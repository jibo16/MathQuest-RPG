// Skill tree store

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { canUnlockNode, skillTreeData } from '../data/skillTreeData';

const useSkillTreeStore = create(
    persist(
        (set, get) => ({
            unlockedNodes: [], // array of node IDs

            unlockNode: (nodeId, branchId) => {
                const state = get();
                if (state.unlockedNodes.includes(nodeId)) return false;

                const tree = skillTreeData[branchId];
                if (!tree) return false;

                const node = tree.nodes.find(n => n.id === nodeId);
                if (!node) return false;

                if (!canUnlockNode(node, state.unlockedNodes)) return false;

                set({ unlockedNodes: [...state.unlockedNodes, nodeId] });
                return true;
            },

            isNodeUnlocked: (nodeId) => get().unlockedNodes.includes(nodeId),

            getUnlockedCountForBranch: (branchId) => {
                const tree = skillTreeData[branchId];
                if (!tree) return 0;
                return tree.nodes.filter(n => get().unlockedNodes.includes(n.id)).length;
            },

            getTotalNodesForBranch: (branchId) => {
                const tree = skillTreeData[branchId];
                if (!tree) return 0;
                return tree.nodes.length;
            },
        }),
        { name: 'mathquest-skilltree' }
    )
);

export default useSkillTreeStore;
