import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { parseArabicLore, LoreData } from '../utils/loreUtils';

interface LoreTooltipProps {
    term: string;
    loreData: LoreData;
    children: React.ReactNode;
}

const LoreTooltip: React.FC<LoreTooltipProps> = ({ children, loreData }) => {
    const [isVisible, setIsVisible] = useState(false);

    const { description } = parseArabicLore(loreData.description);

    return (
        <span 
            className="lore-term"
            onMouseEnter={() => setIsVisible(true)}
            onMouseLeave={() => setIsVisible(false)}
        >
            {children}
            {isVisible && (
                <div className="lore-tooltip-popup">
                    <p>{description}</p>
                    <Link to={loreData.link} className="tooltip-link">
                        عرض المدخل &larr;
                    </Link>
                </div>
            )}
        </span>
    );
};

export default LoreTooltip;
