import { useState } from 'react';
import usePlayerStore from '../stores/playerStore';
import useSkillTreeStore from '../stores/skillTreeStore';
import { getLevelFromXP } from '../engine/xpCalculator';
import { skillTreeData, canUnlockNode } from '../data/skillTreeData';
import { branches, getUnlockedBranches } from '../data/branches';
import './SkillTree.css';

export default function SkillTree() {
    const player = usePlayerStore();
    const skillTree = useSkillTreeStore();
    const level = getLevelFromXP(player.totalXP);
    const unlocked = getUnlockedBranches(level);
    const [selectedBranch, setSelectedBranch] = useState(unlocked[0]?.id || 'arithmetic');

    const tree = skillTreeData[selectedBranch];
    const branchData = branches.find(b => b.id === selectedBranch);

    const handleUnlock = (node) => {
        if (skillTree.isNodeUnlocked(node.id)) return;
        if (!canUnlockNode(node, skillTree.unlockedNodes)) return;
        if (player.skillPoints < node.cost) return;

        for (let i = 0; i < node.cost; i++) {
            player.spendSkillPoint();
        }
        skillTree.unlockNode(node.id, selectedBranch);
    };

    return (
        <div className="page">
            <div className="container">
                <h1 className="page-title">🌳 Árbol de Habilidades</h1>
                <p className="page-subtitle">Puntos disponibles: <strong className="text-accent">{player.skillPoints}</strong> · Desbloquea mejoras</p>

                <div className="branch-tabs">
                    {unlocked.map(b => (
                        <button
                            key={b.id}
                            className={`branch-tab ${selectedBranch === b.id ? 'branch-tab-active' : ''}`}
                            style={{ '--tab-color': b.color }}
                            onClick={() => setSelectedBranch(b.id)}
                        >
                            {b.icon} {b.name}
                        </button>
                    ))}
                </div>

                {tree && (
                    <div className="skill-tree-container">
                        <div className="skill-tree-nodes">
                            {tree.nodes.map(node => {
                                const isUnlocked = skillTree.isNodeUnlocked(node.id);
                                const canUnlock = canUnlockNode(node, skillTree.unlockedNodes) && !isUnlocked && player.skillPoints >= node.cost;

                                return (
                                    <div
                                        key={node.id}
                                        className={`skill-node ${isUnlocked ? 'skill-unlocked' : ''} ${canUnlock ? 'skill-available' : ''}`}
                                        style={{ '--node-color': branchData?.color || 'var(--accent-purple)' }}
                                        onClick={() => canUnlock && handleUnlock(node)}
                                    >
                                        <div className="skill-node-circle">
                                            {isUnlocked ? '✓' : node.cost}
                                        </div>
                                        <span className="skill-node-name">{node.name}</span>
                                        <span className="skill-node-desc">{node.description}</span>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
