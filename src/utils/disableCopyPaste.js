const isEditableTarget = (target) => {
  if (!(target instanceof Element)) return false;

  return (
    target instanceof HTMLInputElement ||
    target instanceof HTMLTextAreaElement ||
    target.isContentEditable
  );
};

export const disableCopyPaste = () => {
  const blockIfNotEditable = (event) => {
    if (isEditableTarget(event.target)) return;
    event.preventDefault();
  };

  const blockShortcuts = (event) => {
    if (isEditableTarget(event.target)) return;

    const key = event.key.toLowerCase();
    const withCtrl = event.ctrlKey || event.metaKey;

    if (
      withCtrl &&
      (key === "c" || key === "x" || key === "v" || key === "a" || key === "u")
    ) {
      event.preventDefault();
    }
  };

  document.addEventListener("copy", blockIfNotEditable);
  document.addEventListener("cut", blockIfNotEditable);
  document.addEventListener("paste", blockIfNotEditable);
  document.addEventListener("contextmenu", blockIfNotEditable);
  document.addEventListener("keydown", blockShortcuts);
};
