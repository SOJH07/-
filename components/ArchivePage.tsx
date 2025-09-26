import React, { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
// FIX: Changed to a named import as ArchiveSidebar is now a named export.
import { ArchiveSidebar } from './ArchiveSidebar';

const ArchivePage: React.FC = () => {
    const location = useLocation();

    useEffect(() => {
        // Apply archive-specific styles to the body
        document.body.classList.add('archive-active');
        // Clean up styles when the component unmounts
        return () => {
             document.body.classList.remove('archive-active');
             // Reset the document title when leaving the archive
             document.title = 'Worldsmith for the Eight Realms';
        };
    }, []);

    return (
        <div className="archive-layout-container">
            <main className="archive-main-content">
                {/* The Outlet will render the correct ArticleDisplay component based on the nested route */}
                <Outlet key={location.pathname} />
            </main>
            <aside className="archive-sidebar-wrapper">
                <ArchiveSidebar key={location.pathname} />
            </aside>
        </div>
    );
};

export default ArchivePage;