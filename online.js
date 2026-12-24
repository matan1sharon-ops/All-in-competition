/* ALL IN — small helpers for online competitions, shared by the admin, registration, scoring
   and invitation pages.
   An online competition has: online: true, endAt (time in ms), and the texts of the invitation
   (distance, targetFace, fee, contactPhone). There are no targets and no schedule. */
(function () {
  // One spelling for the same phone number: 050-123 4567, +972 50 1234567, 972501234567 → 0501234567.
  // Returns '' when it can't be a phone number.
  function normPhone(raw) {
    let d = String(raw || '').replace(/\D/g, '');
    if (d.startsWith('00')) d = d.slice(2);
    if (d.startsWith('972')) d = '0' + d.slice(3).replace(/^0+/, '');
    else if (/^5\d{8}$/.test(d)) d = '0' + d;
    if (d.startsWith('0')) return /^0\d{8,9}$/.test(d) ? d : '';
    return d.length >= 8 && d.length <= 15 ? d : '';
  }
  // WhatsApp needs the number with the country code and without a leading 0
  function waLink(phone, text) {
    const p = normPhone(phone);
    const num = p.startsWith('0') ? '972' + p.slice(1) : p;
    return 'https://wa.me/' + num + '?text=' + encodeURIComponent(text);
  }
  const two = (n) => String(n).padStart(2, '0');
  function endDate(ms) {
    const d = new Date(ms);
    return `${d.getDate()}.${d.getMonth() + 1}.${d.getFullYear()}`;
  }
  function endTime(ms) {
    const d = new Date(ms);
    return `${two(d.getHours())}:${two(d.getMinutes())}`;
  }
  const endText = (ms, lang) => endDate(ms) + (lang === 'he' ? ' בשעה ' : ' at ') + endTime(ms);
  // value for <input type="datetime-local"> / <input type="date">
  function toInput(ms) {
    const d = new Date(ms);
    return `${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())}T${endTime(ms)}`;
  }
  const isOver = (comp) => !!comp.online && Date.now() >= (comp.endAt || 0);
  window.Online = { normPhone, waLink, endDate, endTime, endText, toInput, isOver };
})();
