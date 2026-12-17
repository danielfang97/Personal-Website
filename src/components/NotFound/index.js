import { Link } from 'react-router-dom';
import './index.scss';

const NotFound = () => {
    return (
        <div className="container not-found-page">
            <div className="text-zone">
                <h1>Page not found</h1>
                <p>That address is not part of this site.</p>
                <Link to="/" className="flat-button">Back home</Link>
            </div>
        </div>
    );
};

export default NotFound;
