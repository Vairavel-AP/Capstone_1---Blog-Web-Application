// Delete confirmation modal
const modal = document.getElementById('deleteModal');
let pendingForm = null;

document.querySelectorAll('.btn-delete, .btn-delete-post').forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    pendingForm = btn.closest('form');
    modal.classList.add('active');
  });
});

document.getElementById('modalCancel')?.addEventListener('click', () => {
  modal.classList.remove('active');
  pendingForm = null;
});

document.getElementById('modalConfirm')?.addEventListener('click', () => {
  if (pendingForm) pendingForm.submit();
});

modal?.addEventListener('click', (e) => {
  if (e.target === modal) {
    modal.classList.remove('active');
    pendingForm = null;
  }
});

// Auto-grow textarea
document.querySelectorAll('textarea').forEach(ta => {
  ta.addEventListener('input', () => {
    ta.style.height = 'auto';
    ta.style.height = ta.scrollHeight + 'px';
  });
});
