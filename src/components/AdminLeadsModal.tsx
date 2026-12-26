import React, { useEffect, useState } from 'react';
import {
  User,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
} from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  limit,
  onSnapshot,
  orderBy,
  query,
  updateDoc,
} from 'firebase/firestore';
import {
  OperationType,
  auth,
  db,
  googleProvider,
  handleFirestoreError,
} from '../firebase';
import { AuditRequestRecord, AuditRequestStatus } from '../types';

interface AdminLeadsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

// Accounts that may open the lead list (must match firestore.rules).
const ADMIN_EMAILS = ['jaienabtahy@gmail.com', 'tareqalam94@gmail.com'];
const STATUS_OPTIONS: AuditRequestStatus[] = [
  'new',
  'contacted',
  'booked',
  'archived',
];

export const AdminLeadsModal: React.FC<AdminLeadsModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [leads, setLeads] = useState<AuditRequestRecord[]>([]);
  const [loadingLeads, setLoadingLeads] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [fatalError, setFatalError] = useState<Error | null>(null);

  if (fatalError) {
    throw fatalError;
  }

  const isAuthorizedAdmin = Boolean(
    user &&
      user.emailVerified &&
      ADMIN_EMAILS.includes((user.email || '').toLowerCase())
  );

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthReady(true);
    });
    return unsubscribe;
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen || !authReady || !isAuthorizedAdmin) {
      setLeads([]);
      setLoadingLeads(false);
      return;
    }

    setLoadingLeads(true);
    const leadsQuery = query(
      collection(db, 'auditRequests'),
      orderBy('createdAt', 'desc'),
      limit(50)
    );

    const unsubscribe = onSnapshot(
      leadsQuery,
      (snapshot) => {
        const items: AuditRequestRecord[] = snapshot.docs.map((docSnap) => {
          const data = docSnap.data();
          const createdAtVal =
            data.createdAt && typeof data.createdAt.toMillis === 'function'
              ? data.createdAt.toMillis()
              : null;

          return {
            id: docSnap.id,
            fullName: String(data.fullName ?? ''),
            email: String(data.email ?? ''),
            phone: String(data.phone ?? ''),
            businessName: String(data.businessName ?? ''),
            primaryChallenge: String(data.primaryChallenge ?? ''),
            industry: String(data.industry ?? ''),
            notes: String(data.notes ?? ''),
            status: (data.status as AuditRequestStatus) || 'new',
            createdAtMs: createdAtVal,
          };
        });
        setLeads(items);
        setLoadingLeads(false);
      },
      (error) => {
        setLoadingLeads(false);
        try {
          handleFirestoreError(error, OperationType.LIST, 'auditRequests');
        } catch (wrappedError) {
          setFatalError(
            wrappedError instanceof Error
              ? wrappedError
              : new Error(String(wrappedError))
          );
        }
      }
    );

    return unsubscribe;
  }, [isOpen, authReady, isAuthorizedAdmin]);

  if (!isOpen) return null;

  const handleSignIn = async () => {
    setAuthError(null);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      const msg =
        error instanceof Error ? error.message : 'Unable to sign in right now.';
      setAuthError(msg);
    }
  };

  const handleSignOut = async () => {
    setAuthError(null);
    await signOut(auth);
  };

  const handleStatusChange = async (
    id: string,
    nextStatus: AuditRequestStatus
  ) => {
    try {
      await updateDoc(doc(db, 'auditRequests', id), { status: nextStatus });
    } catch (error) {
      try {
        handleFirestoreError(
          error,
          OperationType.UPDATE,
          `auditRequests/${id}`
        );
      } catch (wrappedError) {
        setFatalError(
          wrappedError instanceof Error
            ? wrappedError
            : new Error(String(wrappedError))
        );
      }
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'auditRequests', id));
    } catch (error) {
      try {
        handleFirestoreError(
          error,
          OperationType.DELETE,
          `auditRequests/${id}`
        );
      } catch (wrappedError) {
        setFatalError(
          wrappedError instanceof Error
            ? wrappedError
            : new Error(String(wrappedError))
        );
      }
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal-container admin-modal-container"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="admin-modal-title"
      >
        <button
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label="Close modal"
        >
          &times;
        </button>

        <div className="modal-header">
          <h3 id="admin-modal-title">Vaena Audit Submissions</h3>
        </div>

        {!authReady ? (
          <p className="modal-subtitle">Checking session...</p>
        ) : !user ? (
          <div className="admin-auth-box">
            <p className="modal-subtitle">
              Sign in with the Vaena team Google account to view and manage audit
              requests.
            </p>
            {authError && (
              <p className="modal-error" role="alert">
                {authError}
              </p>
            )}
            <button
              type="button"
              onClick={handleSignIn}
              className="button modal-submit-button"
            >
              Sign in with Google
            </button>
          </div>
        ) : !isAuthorizedAdmin ? (
          <div className="admin-auth-box">
            <p className="modal-subtitle">
              Signed in as <strong>{user.email}</strong>. Team authorization is
              required to view submissions.
            </p>
            <button
              type="button"
              onClick={handleSignOut}
              className="button lets-talk-button"
            >
              Sign Out
            </button>
          </div>
        ) : (
          <div className="admin-leads-wrap">
            <div className="admin-toolbar">
              <span className="admin-user-label">{user.email}</span>
              <button
                type="button"
                onClick={handleSignOut}
                className="admin-signout-btn"
              >
                Sign out
              </button>
            </div>

            {loadingLeads ? (
              <p className="admin-empty">Loading submissions...</p>
            ) : leads.length === 0 ? (
              <p className="admin-empty">
                No audit requests submitted yet.
              </p>
            ) : (
              <div className="admin-leads-list">
                {leads.map((lead) => (
                  <div key={lead.id} className="admin-lead-card">
                    <div className="admin-lead-top">
                      <div>
                        <h4 className="admin-lead-biz">{lead.businessName}</h4>
                        <p className="admin-lead-person">
                          {lead.fullName} &middot; {lead.industry}
                        </p>
                      </div>
                      <select
                        aria-label={`Status for ${lead.businessName}`}
                        value={lead.status}
                        onChange={(e) =>
                          handleStatusChange(
                            lead.id,
                            e.target.value as AuditRequestStatus
                          )
                        }
                        className="admin-status-select"
                      >
                        {STATUS_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="admin-lead-meta">
                      <span>{lead.phone}</span>
                      <span aria-hidden="true">&middot;</span>
                      <span>{lead.email}</span>
                      <span aria-hidden="true">&middot;</span>
                      <span>{lead.primaryChallenge}</span>
                    </div>

                    {lead.notes && (
                      <p className="admin-lead-notes">{lead.notes}</p>
                    )}

                    <div className="admin-lead-bottom">
                      <span className="admin-lead-date">
                        {lead.createdAtMs
                          ? new Date(lead.createdAtMs).toLocaleString()
                          : 'Just now'}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleDelete(lead.id)}
                        className="admin-delete-btn"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
