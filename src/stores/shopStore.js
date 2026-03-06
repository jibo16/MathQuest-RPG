// Shop store — inventory and purchases

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useShopStore = create(
    persist(
        (set, get) => ({
            ownedItems: [], // array of item IDs
            activeBoosts: [], // { itemId, remainingUses, effect }

            purchaseItem: (itemId) => {
                const state = get();
                if (state.ownedItems.includes(itemId)) return false;
                set({ ownedItems: [...state.ownedItems, itemId] });
                return true;
            },

            ownsItem: (itemId) => get().ownedItems.includes(itemId),

            activateBoost: (item) => {
                const state = get();
                set({
                    activeBoosts: [...state.activeBoosts, {
                        itemId: item.id,
                        remainingUses: item.effect?.duration || 0,
                        effect: item.effect,
                    }],
                });
            },

            consumeBoost: (type) => {
                const state = get();
                const boostIndex = state.activeBoosts.findIndex(b => b.effect?.type === type && b.remainingUses > 0);
                if (boostIndex === -1) return null;

                const boost = state.activeBoosts[boostIndex];
                const newBoosts = [...state.activeBoosts];
                newBoosts[boostIndex] = { ...boost, remainingUses: boost.remainingUses - 1 };

                // Remove depleted boosts
                set({ activeBoosts: newBoosts.filter(b => b.remainingUses > 0) });
                return boost.effect;
            },

            getActiveMultiplier: () => {
                const boosts = get().activeBoosts.filter(b => b.effect?.type === 'xp_multiplier' && b.remainingUses > 0);
                if (boosts.length === 0) return 1;
                return Math.max(...boosts.map(b => b.effect.value));
            },

            hasStreakShield: () => {
                return get().activeBoosts.some(b => b.effect?.type === 'streak_shield' && b.remainingUses > 0);
            },
        }),
        { name: 'mathquest-shop' }
    )
);

export default useShopStore;
