import type {
  AdminSnapshot, BookingRequest, Catalog, ClassSession, Classroom, ClassroomSummary,
  Discovery, Filters, HomeArea, Homework, LessonNote, Listing, ListingDraft,
  Message, PdfNoteAttachment, PriceSettings, PublicAccount, Role,
} from '../shared/domain';

const env = (import.meta as ImportMeta & { env?: Record<string, string> }).env;
const root = (env?.VITE_API_BASE_URL ?? '/api/v1').replace(/\/$/, '');
// Development can use the local demo. Production is connected through same-origin APIs.
export const isBrowserDemo = env?.VITE_SERVICE_MODE !== 'api';
const workspace = (role: Role) => '/workspaces/' + role;
let ownerPreview = false;
export function setOwnerPreview(value: boolean) { ownerPreview = value; }
const roomPath = (role: Role, partnerId: string) =>
  workspace(role) + '/connections/' + encodeURIComponent(partnerId) + '/classroom';

async function request<T>(path: string, options: { method?: string; body?: unknown; signal?: AbortSignal } = {}): Promise<T> {
  if (ownerPreview && (options.method ?? 'GET') !== 'GET' && path !== '/auth/logout') throw new Error('Owner preview is read-only. Return to the owner dashboard to make changes.');
  let response: Response;
  try {
    response = isBrowserDemo
      ? await (await import('./services/browserDemo')).browserDemoRequest(path, options)
      : await fetch(root + path, {
          method: options.method,
          signal: options.signal,
          credentials: 'include',
          headers: options.body === undefined ? undefined : { 'Content-Type': 'application/json' },
          body: options.body === undefined ? undefined : JSON.stringify(options.body),
        });
  } catch (error) {
    if (options.signal?.aborted) throw error;
    throw new Error('Could not reach Shikshak. Check your connection and try again.');
  }
  const data = await response.json().catch(() => undefined);
  if (!response.ok || data === undefined)
    throw new Error(data?.message ?? 'The Shikshak API could not complete this request.');
  return data as T;
}
export interface SignupConfirmation { confirmationRequired: true; message: string }
export interface Registration {
  name: string; email: string; password: string; role: Role;
  localityId: string;
  homeArea?: HomeArea;
}
export interface ProfileInput {
  name: string; localityId: string; bio: string;
  homeArea?: HomeArea;
  strongSubjects: string[]; weakSubjects: string[];
  qualifications: string; experience: string;
}

async function uploadPdf(role: Role, partnerId: string, file: File, kind: 'note' | 'assignment' | 'submission'): Promise<PdfNoteAttachment> {
  const form = new FormData();
  form.set('file', file);
  form.set('kind', kind);
  const response = await fetch(root + workspace(role) + '/connections/' + encodeURIComponent(partnerId) + '/files', {
    method: 'POST', credentials: 'include', body: form,
  });
  const result = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(result.message ?? 'PDF upload failed. Please retry.');
  return result as PdfNoteAttachment;
}
async function downloadPdf(role: Role, partnerId: string, id: string): Promise<Blob> {
  const response = await fetch(root + workspace(role) + '/connections/' + encodeURIComponent(partnerId) + '/files/' + encodeURIComponent(id), { credentials: 'include' });
  if (!response.ok) {
    const data = await response.json().catch(() => ({}));
    throw new Error(data.message ?? 'Could not download this PDF.');
  }
  return response.blob();
}

export const api = {
  catalog: (signal?: AbortSignal) => request<Catalog>('/catalog', { signal }),
  me: (signal?: AbortSignal) => request<PublicAccount>('/auth/me', { signal }),
  signup: (data: Registration) => request<PublicAccount | SignupConfirmation>('/auth/signup', { method: 'POST', body: data }),
  login: (email: string, password: string) =>
    request<PublicAccount>('/auth/login', { method: 'POST', body: { email, password } }),
  logout: () => request<{ ok: boolean }>('/auth/logout', { method: 'POST' }),
  bootstrapAdmin: (data: Omit<Registration, 'role'> & { setupToken: string }) =>
    request<PublicAccount>('/admin/bootstrap', { method: 'POST', body: data }),
  profile: (data: ProfileInput) => request<PublicAccount>('/profile', { method: 'PUT', body: data }),

  discover: (role: Role, filters: Filters, signal?: AbortSignal) => {
    const params = new URLSearchParams();
    for (const [key, value] of Object.entries(filters)) if (value) params.set(key, String(value));
    return request<Discovery>(workspace(role) + '/discovery?' + params, { signal });
  },
  listing: (role: Role, signal?: AbortSignal) => request<Listing | null>(workspace(role) + '/listing', { signal }),
  saveListing: (role: Role, listing: ListingDraft) =>
    request<Listing>(workspace(role) + '/listing', { method: 'PUT', body: listing }),
  save: (role: Role, id: string, saved: boolean) =>
    request<{ saved: boolean }>(workspace(role) + '/listings/' + encodeURIComponent(id) + '/save', { method: 'PUT', body: { saved } }),
  bookings: (role: Role, signal?: AbortSignal) =>
    request<BookingRequest[]>(workspace(role) + '/bookings', { signal }),
  bookClass: (teacherId: string, input: {
    subject: string; grade: string; startsAt: string; durationMinutes: number; note: string;
  }) => request<BookingRequest>(workspace('student') + '/bookings', {
    method: 'POST', body: { teacherId, ...input },
  }),
  decideBooking: (bookingId: string, decision: 'accept' | 'reject') =>
    request<BookingRequest>(workspace('teacher') + '/bookings/' + encodeURIComponent(bookingId), {
      method: 'PUT', body: { decision },
    }),
  messages: (role: Role, id: string, signal?: AbortSignal) =>
    request<Message[]>(workspace(role) + '/connections/' + encodeURIComponent(id) + '/messages', { signal }),
  send: (role: Role, id: string, body: string, messageId: string) =>
    request<Message>(workspace(role) + '/connections/' + encodeURIComponent(id) + '/messages', { method: 'POST', body: { body, id: messageId } }),
  classrooms: (role: Role, signal?: AbortSignal) =>
    request<ClassroomSummary[]>(workspace(role) + '/classrooms', { signal }),
  classroom: (role: Role, partnerId: string, signal?: AbortSignal) =>
    request<Classroom>(roomPath(role, partnerId), { signal }),
  schedule: (role: Role, partnerId: string, data: { title: string; startsAt: string; durationMinutes: number }) =>
    request<ClassSession>(roomPath(role, partnerId) + '/sessions', { method: 'POST', body: data }),
  sessionStatus: (role: Role, partnerId: string, id: string, status: 'completed' | 'cancelled') =>
    request<ClassSession>(roomPath(role, partnerId) + '/sessions/' + encodeURIComponent(id) + '/status', { method: 'PUT', body: { status } }),
  note: (role: Role, partnerId: string, title: string, content: string, pdf?: PdfNoteAttachment) =>
    request<LessonNote>(roomPath(role, partnerId) + '/notes', {
      method: 'POST', body: { title, content, ...(pdf ? { pdf } : {}) },
    }),
  sharePdfNote: async (role: Role, partnerId: string, title: string, content: string, file: File): Promise<LessonNote> => {
    if (!isBrowserDemo) {
      const pdf = await uploadPdf(role, partnerId, file, 'note');
      return api.note(role, partnerId, title, content, pdf);
    }
    if (role !== 'teacher') throw new Error('Only teachers can share PDF notes.');
    // Verify an active teacher/student match before writing binary data.
    await api.classroom(role, partnerId);
    const storage = await import('./services/pdfNotes');
    const pdf = await storage.savePdfNote(file);
    try {
      return await api.note(role, partnerId, title, content, pdf);
    } catch (error) {
      await storage.deletePdfNote(pdf.id).catch(() => undefined);
      throw error;
    }
  },
  getNotePdf: async (role: Role, partnerId: string, noteId: string): Promise<Blob> => {
    
    // Authorize the current account against the actual matched classroom.
    const room = await api.classroom(role, partnerId);
    const pdf = room.notes.find(note => note.id === noteId)?.pdf;
    if (!pdf) throw new Error('This classroom note has no PDF attached.');
    if (!isBrowserDemo) return downloadPdf(role, partnerId, pdf.id);
    const { loadPdfNote } = await import('./services/pdfNotes');
    const blob = await loadPdfNote(pdf.id);
    if (!blob) throw new Error('PDF not found in this browser. It may have been cleared from site storage.');
    return blob;
  },
  assign: (role: Role, partnerId: string, title: string, instructions: string, dueAt: string, pdf?: PdfNoteAttachment) =>
    request<Homework>(roomPath(role, partnerId) + '/homework', {
      method: 'POST', body: { title, instructions, dueAt, ...(pdf ? { pdf } : {}) },
    }),
  assignHomeworkPdf: async (
    role: Role, partnerId: string, title: string, instructions: string, dueAt: string, file: File,
  ): Promise<Homework> => {
    if (!isBrowserDemo) {
      const pdf = await uploadPdf(role, partnerId, file, 'assignment');
      return api.assign(role, partnerId, title, instructions, dueAt, pdf);
    }
    if (role !== 'teacher') throw new Error('Only teachers can attach assignment worksheets.');
    await api.classroom(role, partnerId);
    const storage = await import('./services/pdfNotes');
    const pdf = await storage.savePdfNote(file);
    try {
      return await api.assign(role, partnerId, title, instructions, dueAt, pdf);
    } catch (error) {
      await storage.deletePdfNote(pdf.id).catch(() => undefined);
      throw error;
    }
  },
  submitHomework: (
    role: Role, partnerId: string, id: string, submission: string,
    pdf?: PdfNoteAttachment, removePdf = false,
  ) => request<Homework>(roomPath(role, partnerId) + '/homework/' + encodeURIComponent(id) + '/submit', {
    method: 'PUT', body: { submission, ...(pdf ? { pdf } : {}), ...(removePdf ? { removePdf: true } : {}) },
  }),
  submitHomeworkPdf: async (
    role: Role, partnerId: string, id: string, submission: string, file: File,
  ): Promise<Homework> => {
    if (!isBrowserDemo) {
      const pdf = await uploadPdf(role, partnerId, file, 'submission');
      return api.submitHomework(role, partnerId, id, submission, pdf);
    }
    if (role !== 'student') throw new Error('Only students can submit PDF answer sheets.');
    const room = await api.classroom(role, partnerId);
    const homework = room.homework.find(item => item.id === id);
    if (!homework || homework.reviewedAt) throw new Error('This homework is not available for submission.');
    const storage = await import('./services/pdfNotes');
    const pdf = await storage.savePdfNote(file);
    try {
      const result = await api.submitHomework(role, partnerId, id, submission, pdf);
      if (homework.submissionPdf && homework.submissionPdf.id !== pdf.id)
        await storage.deletePdfNote(homework.submissionPdf.id).catch(() => undefined);
      return result;
    } catch (error) {
      await storage.deletePdfNote(pdf.id).catch(() => undefined);
      throw error;
    }
  },
  removeHomeworkSubmissionPdf: async (
    role: Role, partnerId: string, id: string, submission: string,
  ): Promise<Homework> => {
    if (!isBrowserDemo) return api.submitHomework(role, partnerId, id, submission, undefined, true);
    if (role !== 'student') throw new Error('Only students can change their homework submission.');
    const room = await api.classroom(role, partnerId);
    const homework = room.homework.find(item => item.id === id);
    if (!homework || homework.reviewedAt) throw new Error('This homework is not available for changes.');
    const result = await api.submitHomework(role, partnerId, id, submission, undefined, true);
    if (homework.submissionPdf) {
      const { deletePdfNote } = await import('./services/pdfNotes');
      await deletePdfNote(homework.submissionPdf.id).catch(() => undefined);
    }
    return result;
  },
  getHomeworkPdf: async (
    role: Role, partnerId: string, homeworkId: string, kind: 'assignment' | 'submission',
  ): Promise<Blob> => {
    
    const room = await api.classroom(role, partnerId);
    const item = room.homework.find(homework => homework.id === homeworkId);
    const pdf = kind === 'assignment' ? item?.assignmentPdf : item?.submissionPdf;
    if (!pdf) throw new Error('There is no PDF attached to this homework.');
    if (!isBrowserDemo) return downloadPdf(role, partnerId, pdf.id);
    const { loadPdfNote } = await import('./services/pdfNotes');
    const blob = await loadPdfNote(pdf.id);
    if (!blob) throw new Error('PDF not found in this browser. It may have been cleared from site storage.');
    return blob;
  },
  reviewHomework: (role: Role, partnerId: string, id: string, review: string) =>
    request<Homework>(roomPath(role, partnerId) + '/homework/' + encodeURIComponent(id) + '/review', { method: 'PUT', body: { review } }),

  ownerMfaStatus: () => request<{ aal: 'aal1' | 'aal2'; factors: { id: string; status: string; type: string }[] }>('/auth/mfa/status'),
  ownerMfaEnroll: () => request<{ factorId: string; secret: string; qrCode?: string }>('/auth/mfa/enroll', { method: 'POST', body: {} }),
  ownerMfaVerify: (factorId: string, code: string) => request<{ ok: true }>('/auth/mfa/verify', { method: 'POST', body: { factorId, code } }),
  admin: (signal?: AbortSignal) => request<AdminSnapshot>('/admin', { signal }),
  setPricing: (data: PriceSettings) => request<PriceSettings>('/admin/pricing', { method: 'PUT', body: data }),
  adminAction: (userId: string, action: 'verify' | 'unverify' | 'suspend' | 'activate' | 'hide') => {
    const suffix = action === 'verify' || action === 'unverify' ? 'verification' : action === 'hide' ? 'listing' : 'status';
    return request<PublicAccount>('/admin/accounts/' + encodeURIComponent(userId) + '/' + suffix, { method: 'PUT', body: { action } });
  },
  staffRole: (userId: string, action: 'make-admin' | 'make-owner' | 'revoke-staff') =>
    request<PublicAccount>('/admin/accounts/' + encodeURIComponent(userId) + '/role', { method: 'PUT', body: { action } }),
};
