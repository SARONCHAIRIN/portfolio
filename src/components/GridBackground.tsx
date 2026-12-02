export default function GridBackground() {
    return (
        <div className="grid-background" aria-hidden="true">
            <div className="grid-container">

                {/* Bottom Grid */}
                <div className="grid-plane grid-bottom">
                    <div className="grid-lines" />
                </div>

                {/* Left Grid */}
                <div className="grid-side grid-left">
                    <div className="grid-side-lines" />
                </div>

                {/* Right Grid */}
                <div className="grid-side grid-right">
                    <div className="grid-side-lines" />
                </div>

            </div>

            <div className="grid-ambient-glow" />
        </div>
    );
}