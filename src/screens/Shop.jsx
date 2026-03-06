import { useState } from 'react';
import usePlayerStore from '../stores/playerStore';
import useShopStore from '../stores/shopStore';
import { shopItems, shopCategories, rarityColors } from '../data/shopItems';
import { Coins } from 'lucide-react';
import './Shop.css';

export default function Shop() {
    const [selectedCat, setSelectedCat] = useState('all');
    const player = usePlayerStore();
    const shopStore = useShopStore();

    const filtered = selectedCat === 'all'
        ? shopItems
        : shopItems.filter(i => i.category === selectedCat);

    const handleBuy = (item) => {
        if (shopStore.ownsItem(item.id)) return;
        if (!player.spendCoins(item.price)) return;
        shopStore.purchaseItem(item.id);

        // Apply item effects
        if (item.category === 'titles') {
            const titleName = item.name.replace('Título: ', '');
            player.setTitle(titleName);
        }
        if (item.effect) {
            shopStore.activateBoost(item);
        }
    };

    return (
        <div className="page">
            <div className="container">
                <div className="shop-header">
                    <h1 className="page-title">🛒 Tienda</h1>
                    <div className="shop-coins">
                        <Coins size={20} />
                        <span>{player.coins}</span>
                    </div>
                </div>

                <div className="branch-tabs" style={{ marginBottom: 'var(--space-xl)' }}>
                    <button
                        className={`branch-tab ${selectedCat === 'all' ? 'branch-tab-active' : ''}`}
                        style={{ '--tab-color': 'var(--accent-gold)' }}
                        onClick={() => setSelectedCat('all')}
                    >
                        Todos
                    </button>
                    {shopCategories.map(cat => (
                        <button
                            key={cat.id}
                            className={`branch-tab ${selectedCat === cat.id ? 'branch-tab-active' : ''}`}
                            style={{ '--tab-color': 'var(--accent-gold)' }}
                            onClick={() => setSelectedCat(cat.id)}
                        >
                            {cat.icon} {cat.name}
                        </button>
                    ))}
                </div>

                <div className="shop-grid">
                    {filtered.map(item => {
                        const owned = shopStore.ownsItem(item.id);
                        const canAfford = player.coins >= item.price;
                        return (
                            <div
                                key={item.id}
                                className={`shop-item card ${owned ? 'shop-owned' : ''} ${!canAfford && !owned ? 'shop-expensive' : ''}`}
                                style={{ '--rarity-color': rarityColors[item.rarity] }}
                            >
                                <span className="shop-item-icon">{item.icon}</span>
                                <h4 className="shop-item-name">{item.name}</h4>
                                <p className="shop-item-desc">{item.description}</p>
                                <span className="shop-item-rarity" style={{ color: rarityColors[item.rarity] }}>
                                    {item.rarity}
                                </span>
                                {owned ? (
                                    <span className="badge badge-emerald">Comprado</span>
                                ) : (
                                    <button
                                        className="btn btn-gold btn-sm"
                                        onClick={() => handleBuy(item)}
                                        disabled={!canAfford}
                                    >
                                        💰 {item.price}
                                    </button>
                                )}
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
