import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import AtlasHub from './components/AtlasHub';
import RealmPage from './components/RealmPage';
import ThemeToggleButton from './components/ThemeToggleButton';
import ArchivePage from './components/ArchivePage';
import ArticleDisplay from './components/ArticleDisplay';
import { TheThreshold } from './components/TheThreshold';
import CharacterArchetypes from './components/CharacterArchetypes';


const App: React.FC = () => {
    return (
        <>
            <ThemeToggleButton />
            <Routes>
                <Route path="/" element={<Navigate to="/atlas" replace />} />
                <Route path="/atlas" element={<AtlasHub />} />
                <Route path="/the-threshold" element={<TheThreshold />} />
                <Route path="/realm/:worldId" element={<RealmPage />} />
                
                {/* Archive Routes - New Nested Structure */}
                <Route path="/archive" element={<ArchivePage />}>
                    <Route index element={<ArticleDisplay />} />
                    <Route path="realms/:realmSlug" element={<ArticleDisplay />} />
                    <Route path="realms/:realmSlug/:sectionSlug" element={<ArticleDisplay />} />
                    <Route path="cosmology/:slug" element={<ArticleDisplay />} />
                    <Route path="codex/:slug" element={<ArticleDisplay />} />
                    <Route path="codex/character-archetypes" element={<CharacterArchetypes />} />
                </Route>
            </Routes>
        </>
    );
};

export default App;