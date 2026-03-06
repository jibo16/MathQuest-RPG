import usePlayerStore from '../stores/playerStore';
import './AvatarDisplay.css';

export default function AvatarDisplay({ size = 'md', showName = false }) {
    const name = usePlayerStore(s => s.name);
    const avatar = usePlayerStore(s => s.avatar);
    const frame = usePlayerStore(s => s.frame);
    const title = usePlayerStore(s => s.title);

    return (
        <div className={`avatar-display avatar-display-${size}`}>
            <div className={`avatar-circle ${frame ? 'avatar-framed' : ''}`}>
                <span className="avatar-emoji">{avatar}</span>
            </div>
            {showName && (
                <div className="avatar-info">
                    <span className="avatar-name">{name}</span>
                    {title && <span className="avatar-title">{title}</span>}
                </div>
            )}
        </div>
    );
}
