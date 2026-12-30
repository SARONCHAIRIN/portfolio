import type { CSSProperties } from 'react';
import { Database, Github } from 'lucide-react';
import './ProfilePhoto.css';

const DEVICON = 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/';
const logo = (path: string) => <img src={DEVICON + path} alt="" />;

// Listed from the orbit nearest the sun to the farthest.
// r = orbit radius, time = seconds per lap (farther = slower), angle = start position
const PLANETS = [
    { name: 'GitHub', r: 0.23, time: 10, angle: 200, icon: <Github /> },
    { name: 'Database', r: 0.28, time: 14, angle: 320, icon: <Database /> },
    { name: 'Flutter', r: 0.33, time: 20, angle: 90, icon: logo('flutter/flutter-original.svg'), moon: logo('dart/dart-original.svg') },
    { name: 'Node.js', r: 0.38, time: 27, angle: 250, icon: logo('nodejs/nodejs-original.svg') },
    { name: 'Firebase', r: 0.425, time: 35, angle: 20, icon: logo('firebase/firebase-original.svg') },
    { name: 'Jenkins', r: 0.47, time: 44, angle: 150, icon: logo('jenkins/jenkins-original.svg') },
];

export default function ProfilePhoto({ src }: { src: string }) {
    return (
        <div className="orbit">
            {PLANETS.map((p) => (
                <div key={p.name} className="orbit-ring" style={{ '--n': p.r } as CSSProperties} />
            ))}
            <div className="orbit-photo">
                <img src={src} alt="CHHAIRIN SARON - Flutter Developer" />
        <div className="sun" aria-hidden="true" />
            </div>
            {PLANETS.map((p) => {
                const label = p.moon ? `${p.name} and Dart` : p.name;
                return (
                    <span
                        key={p.name}
                        className="orbit-item"
                        style={{ '--n': p.r, '--a': `${p.angle}deg`, animationDuration: `${p.time}s` } as CSSProperties}
                        title={label}
                        role="img"
                        aria-label={label}
                    >
                        {p.icon}
                        {/* Dart circles Flutter like the moon circles the earth */}
                        {p.moon && (
                            <span className="moon-path">
                                <span className="moon">{p.moon}</span>
                            </span>
                        )}
                    </span>
                );
            })}
        </div>
    );
}