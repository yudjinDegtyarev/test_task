const API_BASE = 'https://api.green-api.com';

const $ = (id) => document.getElementById(id);

function showResponse(data) {
    const text = typeof data === 'string' ? data : JSON.stringify(data, null, 2);
    $('responseArea').value = text;
}

function getCredentials() {
    const idInstance = $('idInstance').value.trim();
    const apiTokenInstance = $('apiTokenInstance').value.trim();
    if (!idInstance || !apiTokenInstance) {
        showResponse({ error: 'Заполните idInstance и ApiTokenInstance' });
        return null;
    }
    return { idInstance, apiTokenInstance };
}

function normalizePhone(raw) {
    return raw.replace(/\D/g, '');
}

function extractFileName(url) {
    try {
        const pathname = new URL(url).pathname;
        const name = pathname.split('/').filter(Boolean).pop();
        return name || 'file';
    } catch {
        return 'file';
    }
}

async function callApi(method, options = {}) {
    const creds = getCredentials();
    if (!creds) return;

    const url = `${API_BASE}/waInstance${creds.idInstance}/${method}/${creds.apiTokenInstance}`;

    try {
        const res = await fetch(url, options);
        const text = await res.text();
        let body;
        try {
            body = JSON.parse(text);
        } catch {
            body = text;
        }

        if (!res.ok) {
            showResponse({ status: res.status, statusText: res.statusText, body });
            return;
        }
        showResponse(body);
    } catch (err) {
        showResponse({ error: err.message });
    }
}

async function handleGetSettings() {
    await callApi('getSettings');
}

async function handleGetStateInstance() {
    await callApi('getStateInstance');
}

async function handleSendMessage() {
    const phone = normalizePhone($('phoneMessage').value);
    const message = $('messageText').value;
    if (!phone) {
        showResponse({ error: 'Укажите номер телефона' });
        return;
    }
    if (!message) {
        showResponse({ error: 'Введите текст сообщения' });
        return;
    }
    await callApi('sendMessage', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            chatId: `${phone}@c.us`,
            message: message
        })
    });
}

async function handleSendFileByUrl() {
    const phone = normalizePhone($('phoneFile').value);
    const urlFile = $('urlFile').value.trim();
    if (!phone) {
        showResponse({ error: 'Укажите номер телефона' });
        return;
    }
    if (!urlFile) {
        showResponse({ error: 'Укажите URL файла' });
        return;
    }
    await callApi('sendFileByUrl', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            chatId: `${phone}@c.us`,
            urlFile: urlFile,
            fileName: extractFileName(urlFile)
        })
    });
}

document.addEventListener('DOMContentLoaded', () => {
    $('btnGetSettings').addEventListener('click', handleGetSettings);
    $('btnGetStateInstance').addEventListener('click', handleGetStateInstance);
    $('btnSendMessage').addEventListener('click', handleSendMessage);
    $('btnSendFileByUrl').addEventListener('click', handleSendFileByUrl);
});
