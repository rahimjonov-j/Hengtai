import { crmDefaults } from '../data/funnelContent';

const CRM_URL = import.meta.env.VITE_CRM_WEBHOOK_URL;
const LEAD_QUEUE_KEY = 'hengtai-pending-leads';

function readQueue() {
  try {
    const raw = window.localStorage.getItem(LEAD_QUEUE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (error) {
    return [];
  }
}

function writeQueue(queue) {
  window.localStorage.setItem(LEAD_QUEUE_KEY, JSON.stringify(queue));
}

function enqueueLead(payload) {
  const queue = readQueue();
  queue.push(payload);
  writeQueue(queue);
}

async function postLead(payload) {
  const response = await fetch(CRM_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error('CRM qabul qilmadi');
  }

  return response;
}

export async function flushQueuedLeads() {
  if (!CRM_URL) return;

  const queue = readQueue();

  if (!queue.length) return;

  const pending = [...queue];
  writeQueue([]);

  for (const payload of pending) {
    try {
      await postLead(payload);
    } catch (error) {
      enqueueLead(payload);
    }
  }
}

export async function submitLead({ fullName, phone, interest, source, note }) {
  const payload = {
    ...crmDefaults,
    fullName,
    phone,
    interest,
    note,
    source,
    page: window.location.href,
    createdAt: new Date().toISOString(),
  };

  if (!CRM_URL) {
    enqueueLead(payload);
    return { status: 'queued' };
  }

  try {
    await postLead(payload);
    return { status: 'sent' };
  } catch (error) {
    enqueueLead(payload);
    return { status: 'queued' };
  }
}
