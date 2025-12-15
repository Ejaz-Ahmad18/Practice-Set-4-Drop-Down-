import { useState } from "react";
import './hero.css';

function Hero() {
    const [open1, setOpen1] = useState(false);
    const [open2, setOpen2] = useState(false);
    const [open3, setOpen3] = useState(false);

    return (
        <div className="cont">
            <div className="all-card">
                <h1>My Bookings</h1>
                <p>View and manage your upcoming trips</p>

                {/* Card 1 */}
                <div className="card">
                    <div className="card-header" onClick={() => setOpen1(!open1)}>
                        <span className="status-dot"></span>
                        <h3>Magic Of Kerala</h3>
                        <span className="arrow">{open1 ? "▲" : "▼"}</span>
                    </div>
                    {open1 && (
                        <div className="card-body">
                            <p>Date: Sep 30, 2025</p>
                            <p>Travelers: 2</p>
                            <p>Price: ₹14,400</p>
                            <p>Status: Confirmed</p>
                        </div>
                    )}
                </div>

                {/* Card 2 */}
                <div className="card">
                    <div className="card-header" onClick={() => setOpen2(!open2)}>
                        <span className="status-dot"></span>
                        <h3>Summer Spiti Circuit with Chandratal</h3>
                        <span className="arrow">{open2 ? "▲" : "▼"}</span>
                    </div>
                    {open2 && (
                        <div className="card-body">
                            <p>Date: Sep 24, 2025</p>
                            <p>Travelers: 3</p>
                            <p>Price: ₹50,997</p>
                            <p>Status: Confirmed</p>
                        </div>
                    )}
                </div>
                 {/* Card 3 */}
                <div className="card">
                    <div className="card-header" onClick={() => setOpen3(!open3)}>
                        <span className="status-dot"></span>
                        <h3>Winter Spiti Valley</h3>
                        <span className="arrow">{open2 ? "▲" : "▼"}</span>
                    </div>
                    {open3 && (
                        <div className="card-body">
                            <p>Date: Sep 24, 2025</p>
                            <p>Travelers: 3</p>
                            <p>Price: ₹50,997</p>
                            <p>Status: Confirmed</p>
                        </div>
                    )}
            </div>
        </div>
        </div>
    )
}

export default Hero;
