import React from 'react';

const SideNote: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    return (
        <aside className="side-note">
            {children}
        </aside>
    );
};

export default SideNote;