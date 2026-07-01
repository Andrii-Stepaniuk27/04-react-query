import css from './MovieModal.module.css';
import type { Movie } from "../../types/movie.ts";
import { useEffect } from "react";
import { createPortal } from "react-dom";

interface MovieModalProps {
  onClose: () => void;
  movie: Movie;
}

function MovieModal({ movie: { title, backdrop_path, overview, release_date, vote_average }, onClose }: MovieModalProps) {
    const handleClose = (event: React.MouseEvent<HTMLDivElement>) => {
        if (event.target === event.currentTarget) {
            onClose();
        }
    };

    useEffect(() => {
        const handleEsc = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                onClose();
            }
        };
        document.addEventListener('keydown', handleEsc);
        document.body.style.overflow = 'hidden'; 
        return () => {
            document.removeEventListener('keydown', handleEsc);
            document.body.style.overflow = "";
        };
    }, [onClose]);

    return createPortal(
        <div className={css.backdrop} role="dialog" aria-modal="true" onClick={handleClose}>
            <div className={css.modal}>
                <button className={css.closeButton} aria-label="Close modal" onClick={onClose}>
                    &times;
                </button>
                <img
                    src={`https://image.tmdb.org/t/p/original/${backdrop_path}`}
                    alt={title}
                    className={css.image}
                />
                <div className={css.content}>
                    <h2>{title}</h2>
                    <p>{overview}</p>
                    <p>
                        <strong>Release Date:</strong> {release_date}
                    </p>
                    <p>
                        <strong>Rating:</strong> {vote_average}/10
                    </p>
                </div>
            </div>
        </div>,
        document.body,
    );
}

export default MovieModal;