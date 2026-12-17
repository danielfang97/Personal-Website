import { useEffect, useRef } from 'react';
import './index.scss';

const Modal = ({ project, onClose }) => {
    const dialogRef = useRef(null);
    const closeRef = useRef(null);

    useEffect(() => {
        const previouslyFocused = document.activeElement;
        closeRef.current?.focus();

        const onKeyDown = (event) => {
            if (event.key === 'Escape') {
                onClose();
                return;
            }

            if (event.key !== 'Tab' || !dialogRef.current) {
                return;
            }

            const focusable = dialogRef.current.querySelectorAll(
                'button, a[href], input, textarea, select, [tabindex]:not([tabindex="-1"])'
            );
            if (focusable.length === 0) {
                return;
            }

            const first = focusable[0];
            const last = focusable[focusable.length - 1];

            if (event.shiftKey && document.activeElement === first) {
                event.preventDefault();
                last.focus();
            } else if (!event.shiftKey && document.activeElement === last) {
                event.preventDefault();
                first.focus();
            }
        };

        document.addEventListener('keydown', onKeyDown);
        return () => {
            document.removeEventListener('keydown', onKeyDown);
            if (previouslyFocused instanceof HTMLElement) {
                previouslyFocused.focus();
            }
        };
    }, [onClose]);

    return (
        <div className="modal-backdrop" onClick={onClose}>
            <div
                className="modal-content"
                role="dialog"
                aria-modal="true"
                aria-labelledby="project-modal-title"
                ref={dialogRef}
                onClick={(event) => event.stopPropagation()}
            >
                <button ref={closeRef} onClick={onClose} className="modal-close-btn">Close</button>
                <h1 id="project-modal-title" className="modal-title">{project.title}</h1>
                <div className="modal-description">
                    <div className="modal-text">
                        <p>{project.desc}</p>
                    </div>
                    <img src={project.modalImgUrl || project.imgUrl} alt={project.title} className="modal-image" />
                </div>
                {project.link && (
                    <a href={project.link} className="learn-more-btn" target="_blank" rel="noopener noreferrer">Learn More</a>
                )}
            </div>
        </div>
    );
};

export default Modal;
