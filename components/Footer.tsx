import { Github, Heart } from 'lucide-react';
import './Footer.css';

export default function Footer() {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-content">
                    <p className="footer-text">
                        Made with <Heart size={16} className="heart-icon" fill="currentColor" /> by IndianBites
                    </p>
                    <p className="footer-copyright">
                        © {new Date().getFullYear()} IndianBites. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
}
