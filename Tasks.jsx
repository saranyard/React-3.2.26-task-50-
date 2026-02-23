import React, { useState, useEffect, useRef } from "react";
export const Task1 = () => {
    const [isOpen, setIsOpen] = useState(true);

    const toggleSidebar = () => {
        setIsOpen(!isOpen);
    };

    return (

        <div style={styles.container}>

            {/* Sidebar */}
            <div
                style={{
                    ...styles.sidebar,
                    width: isOpen ? "250px" : "70px",
                }}
            >
                <button style={styles.toggleBtn} onClick={toggleSidebar}>
                    ☰ TOGGLE
                </button>

                <ul style={styles.menu}>
                    <li style={styles.menuItem}>
                        <span style={styles.icon}>🏠</span>
                        {isOpen && <span>Dashboard</span>}
                    </li>

                    <li style={styles.menuItem}>
                        <span style={styles.icon}>👤</span>
                        {isOpen && <span>Profile</span>}
                    </li>

                    <li style={styles.menuItem}>
                        <span style={styles.icon}>📊</span>
                        {isOpen && <span>Reports</span>}
                    </li>

                    <li style={styles.menuItem}>
                        <span style={styles.icon}>⚙️</span>
                        {isOpen && <span>Settings</span>}
                    </li>
                </ul>
            </div>

            {/* Main Content */}
            <div style={styles.content}>
                <h1>Collapsible Sidebar</h1>
                <p>Click the toggle button to collapse or expand the sidebar.</p>
            </div>
        </div>
    );
};

const styles = {
    container: {
        display: "flex",
        height: "100vh",
        fontFamily: "Arial, sans-serif",
    },
    sidebar: {
        backgroundColor: "#1e293b",
        color: "white",
        transition: "0.3s",
        overflow: "hidden",
        paddingTop: "20px",
    },
    toggleBtn: {
        background: "none",
        border: "none",
        color: "white",
        fontSize: "22px",
        cursor: "pointer",
        marginLeft: "15px",
        marginBottom: "20px",
    },
    menu: {
        listStyle: "none",
        padding: "0",
    },
    menuItem: {
        display: "flex",
        alignItems: "center",
        padding: "12px 20px",
        cursor: "pointer",
        gap: "15px",
        whiteSpace: "nowrap",
    },
    icon: {
        fontSize: "18px",
    },
    content: {
        flex: 1,
        padding: "40px",
        backgroundColor: "#f1f5f9",
    },
};



export const Task2 = () => {
    const [isOpen, setIsOpen] = useState(true);
    const [activeItem, setActiveItem] = useState("Dashboard");

    const menuItems = [
        { name: "Dashboard", icon: "🏠" },
        { name: "Profile", icon: "👤" },
        { name: "Reports", icon: "📊" },
        { name: "Settings", icon: "⚙️" },
    ];

    return (
        <div style={styles.container}>

            {/* Sidebar */}
            <div
                style={{
                    ...styles.sidebar,
                    width: isOpen ? "250px" : "70px",
                }}
            >
                <button style={styles.toggleBtn} onClick={() => setIsOpen(!isOpen)}>
                    ☰
                </button>

                <ul style={styles.menu}>
                    {menuItems.map((item) => (
                        <li
                            key={item.name}
                            onClick={() => setActiveItem(item.name)}
                            style={{
                                ...styles.menuItem,
                                backgroundColor:
                                    activeItem === item.name ? "#334155" : "transparent",
                            }}
                        >
                            <span style={styles.icon}>{item.icon}</span>
                            {isOpen && <span>{item.name}</span>}
                        </li>
                    ))}
                </ul>
            </div>

            {/* Main Content */}
            <div style={styles.content}>
                <h1>2. Show Active Sidebar Menu Item</h1>
                <h2>Selected Menu: {activeItem}</h2>
                <p>Click any sidebar item to make it active.</p>
            </div>

        </div>
    );
};

const styles1 = {
    container: {
        display: "flex",
        height: "100vh",
        fontFamily: "Arial, sans-serif",
    },
    sidebar: {
        backgroundColor: "#1e293b",
        color: "white",
        transition: "0.3s",
        overflow: "hidden",
        paddingTop: "20px",
    },
    toggleBtn: {
        background: "none",
        border: "none",
        color: "white",
        fontSize: "22px",
        cursor: "pointer",
        marginLeft: "15px",
        marginBottom: "20px",
    },
    menu: {
        listStyle: "none",
        padding: "0",
    },
    menuItem: {
        display: "flex",
        alignItems: "center",
        padding: "12px 20px",
        cursor: "pointer",
        gap: "15px",
        whiteSpace: "nowrap",
        transition: "0.3s",
    },
    icon: {
        fontSize: "18px",
    },
    content: {
        flex: 1,
        padding: "40px",
        backgroundColor: "#f1f5f9",
    },
};







export const Task3 = () => {
    const [open, setOpen] = useState(false);

    return (
        <div>
            <h1>3. Expand and collapse submenu items.</h1>

            <button onClick={() => setOpen(!open)}>Toggle Submenu</button>

            {open && (
                <ul>
                    <li>Submenu 1</li>
                    <li>Submenu 2</li>
                </ul>
            )}
        </div>
    );
};






export const Task4 = () => {
    const [show, setShow] = useState(true);

    return (
        <div>
            <h1>4. Toggle header visibility on button click.</h1>

            <button onClick={() => setShow(!show)}>Toggle Header</button>

            {show && <h2>Header Visible</h2>}
        </div>
    );
};







export const Task5 = () => {
    const [showFooter, setShowFooter] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 200) {
                setShowFooter(true);
            } else {
                setShowFooter(false);
            }
        };

        window.addEventListener("scroll", handleScroll);

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    return (
        <div style={styles2.page}>
            <h1>5. Create a Sticky Footer That Appears on Scroll</h1>

            <p style={styles2.content}>
                Scroll down to see the sticky footer appear.
            </p>

            <div style={styles2.scrollContent}></div>

            {showFooter && (
                <div style={styles2.footer}>
                    This is a Sticky Footer (Visible on Scroll)
                </div>
            )}
        </div>
    );
};

const styles2 = {
    page: {
        fontFamily: "Arial, sans-serif",
        padding: "20px",
    },
    content: {
        marginBottom: "20px",
    },
    scrollContent: {
        height: "1000px",
    },
    footer: {
        position: "fixed",
        bottom: "0",
        left: "0",
        width: "100%",
        backgroundColor: "#1e293b",
        color: "white",
        textAlign: "center",
        padding: "15px",
        fontSize: "16px",
    },
};







export const Task6 = () => {
    const [show, setShow] = useState(false);

    return (
        <div>
            <h1>6. Show and hide a notification banner manually.</h1>

            <button onClick={() => setShow(!show)}>Toggle Banner</button>

            {show && <div style={{ background: "yellow" }}>Welcome to my banner</div>}
        </div>
    );
};




export const Task7 = () => {
    const [show, setShow] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => setShow(false), 3000);
        return () => clearTimeout(timer);
    }, []);

    return (
        <div>
            <h1>7. Auto-hide notification after few seconds.</h1>

            {show && <div style={{ background: "lightgreen" }}>Auto Hidden</div>}
        </div>
    );
};







export const Task8 = () => {
    return (
        <div>
            <h1>8. Display a floating action button.</h1>

            <button
                style={{
                    position: "fixed",
                    bottom: "20px",
                    right: "20px",
                    borderRadius: "50%",
                    padding: "20px",
                    background: "blue",
                    color: "white"
                }}
            >
                +
            </button>
        </div>
    );
};








export const Task9 = () => {
    const [show, setShow] = useState(false);

    return (
        <div>
            <h1>9. Show tooltip text on icon hover.</h1>

            <span
                onMouseEnter={() => setShow(true)}
                onMouseLeave={() => setShow(false)}
            >
                ℹ️
            </span>

            {show && <div>Tooltip Text</div>}
        </div>
    );
};





export const Task10 = () => {
    const [show, setShow] = useState(false);

    return (
        <div>
            <h1>10. Hide tooltip when mouse leaves.</h1>

            <span
                onMouseEnter={() => setShow(true)}
                onMouseLeave={() => setShow(false)}
            >
                ❓
            </span>

            {show && <div>Tooltip Hidden on Leave</div>}
        </div>
    );
};





const styles3 = {
    container: {
        height: "100vh",
        padding: "40px",
        fontFamily: "Arial, sans-serif",
        backgroundColor: "#f1f5f9",
    },
    dropdown: {
        position: "relative",
        display: "inline-block",
    },
    button: {
        padding: "10px 20px",
        fontSize: "16px",
        cursor: "pointer",
        borderRadius: "5px",
        border: "none",
        backgroundColor: "#2563eb",
        color: "white",
    },
    menu: {
        listStyle: "none",
        padding: "10px 0",
        margin: "10px 0 0 0",
        backgroundColor: "white",
        borderRadius: "5px",
        boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
        width: "150px",
    },
    menuItem: {
        padding: "10px 15px",
        cursor: "pointer",
    },
};

export const Task11 = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div style={styles3.container}>
            <h1>11. Create a Dropdown Menu with Open/Close Logic</h1>

            <div style={styles3.dropdown}>
                <button
                    style={styles3.button}
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? "Close Menu ▲" : "Open Menu ▼"}
                </button>

                {isOpen && (
                    <ul style={styles3.menu}>
                        <li style={styles3.menuItem}>Option 1</li>
                        <li style={styles3.menuItem}>Option 2</li>
                        <li style={styles3.menuItem}>Option 3</li>
                    </ul>
                )}
            </div>
        </div>
    );
};






export const Task12 = () => {
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef(null);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (
                dropdownRef.current &&
                !dropdownRef.current.contains(event.target)
            ) {
                setIsOpen(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    return (
        <div style={{ padding: "40px" }}>
            <h1>12. Close Dropdown When Clicking Outside</h1>

            <div ref={dropdownRef} style={{ position: "relative", display: "inline-block" }}>
                <button onClick={() => setIsOpen(!isOpen)}>
                    Toggle Menu
                </button>

                {isOpen && (
                    <ul
                        style={{
                            listStyle: "none",
                            padding: "10px",
                            margin: "10px 0 0 0",
                            border: "1px solid #ccc",
                            backgroundColor: "#f9f9f9",
                            position: "absolute"
                        }}
                    >
                        <li>Option 1</li>
                        <li>Option 2</li>
                        <li>Option 3</li>
                    </ul>
                )}
            </div>
        </div>
    );
};







export const Task13 = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div style={{ padding: "40px", fontFamily: "Arial" }}>
            <h1>13. Toggle Dropdown Arrow Icon Direction.</h1>

            <div style={{ position: "relative", display: "inline-block" }}>
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    style={{
                        padding: "10px 20px",
                        fontSize: "16px",
                        cursor: "pointer",
                        borderRadius: "5px",
                        border: "none",
                        backgroundColor: "#2563eb",
                        color: "white"
                    }}
                >
                    Dropdown {isOpen ? "▲" : "▼"}
                </button>

                {isOpen && (
                    <ul
                        style={{
                            listStyle: "none",
                            padding: "10px",
                            marginTop: "10px",
                            backgroundColor: "#f1f5f9",
                            border: "1px solid #ccc",
                            borderRadius: "5px"
                        }}
                    >
                        <li>Option 1</li>
                        <li>Option 2</li>
                        <li>Option 3</li>
                    </ul>
                )}
            </div>
        </div>
    );
};







export const Task14 = () => {
    const [isLocked, setIsLocked] = useState(true);

    return (
        <div style={{ padding: "40px", fontFamily: "Arial" }}>
            <h1>14. Show Different Icons Based on State.</h1>

            <button
                onClick={() => setIsLocked(!isLocked)}
                style={{
                    padding: "10px 20px",
                    fontSize: "16px",
                    cursor: "pointer"
                }}
            >
                {isLocked ? "🔒 Locked" : "🔓 Unlocked"}
            </button>
        </div>
    );
};







export const Task15 = () => {
    const [showOverlay, setShowOverlay] = useState(false);

    return (
        <div style={{ padding: "40px", fontFamily: "Arial" }}>
            <h1>15. Disable Background Interaction When Overlay is Active.</h1>

            {/* Background Content */}
            <button
                onClick={() => alert("Background Button Clicked")}
                disabled={showOverlay}
                style={{
                    padding: "10px 20px",
                    marginRight: "10px"
                }}
            >
                Background Button
            </button>

            <button
                onClick={() => setShowOverlay(true)}
                style={{ padding: "10px 20px" }}
            >
                Open Overlay
            </button>

            {/* Overlay */}
            {showOverlay && (
                <div
                    style={{
                        position: "fixed",
                        top: 0,
                        left: 0,
                        width: "100%",
                        height: "100%",
                        backgroundColor: "rgba(0,0,0,0.5)",
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center"
                    }}
                >
                    <div
                        style={{
                            backgroundColor: "white",
                            padding: "30px",
                            borderRadius: "5px"
                        }}
                    >
                        <h2>Overlay Active</h2>
                        <button
                            onClick={() => setShowOverlay(false)}
                            style={{ marginTop: "10px" }}
                        >
                            Close
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};








export const Task16 = () => {

    const cardData = [
        { id: 1, title: "Card 1", description: "This is the first card." },
        { id: 2, title: "Card 2", description: "This is the second card." },
        { id: 3, title: "Card 3", description: "This is the third card." }
    ];

    return (
        <div style={{ padding: "40px", fontFamily: "Arial" }}>
            <h1>16. Display Cards from Array Data.</h1>

            <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
                {cardData.map((card) => (
                    <div
                        key={card.id}
                        style={{
                            border: "1px solid #ccc",
                            padding: "20px",
                            width: "200px",
                            borderRadius: "5px"
                        }}
                    >
                        <h3>{card.title}</h3>
                        <p>{card.description}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};




export const Task17 = () => {

    const cardData = [
        { id: 1, title: "Card 1", description: "This is the first card." },
        { id: 2, title: "Card 2", description: "This is the second card." },
        { id: 3, title: "Card 3", description: "This is the third card." }
    ];

    const [hoveredId, setHoveredId] = useState(null);

    return (
        <div style={{ padding: "40px", fontFamily: "Arial" }}>
            <h1>17. Highlight Card on Hover.</h1>

            <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
                {cardData.map((card) => (
                    <div
                        key={card.id}
                        onMouseEnter={() => setHoveredId(card.id)}
                        onMouseLeave={() => setHoveredId(null)}
                        style={{
                            border: "1px solid #ccc",
                            padding: "20px",
                            width: "200px",
                            borderRadius: "5px",
                            cursor: "pointer",
                            backgroundColor:
                                hoveredId === card.id ? "#e0f2fe" : "white",
                            boxShadow:
                                hoveredId === card.id
                                    ? "0 4px 10px rgba(0,0,0,0.2)"
                                    : "none",
                            transition: "0.3s"
                        }}
                    >
                        <h3>{card.title}</h3>
                        <p>{card.description}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};





export const Task18 = () => {

    const cardData = [
        { id: 1, title: "Card 1", description: "This is the first card." },
        { id: 2, title: "Card 2", description: "This is the second card." },
        { id: 3, title: "Card 3", description: "This is the third card." }
    ];

    const [selectedId, setSelectedId] = useState(null);

    return (
        <div style={{ padding: "40px", fontFamily: "Arial" }}>
            <h1>18. Select a Card on Click.</h1>

            <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
                {cardData.map((card) => (
                    <div
                        key={card.id}
                        onClick={() => setSelectedId(card.id)}
                        style={{
                            border: selectedId === card.id
                                ? "2px solid blue"
                                : "1px solid #ccc",
                            padding: "20px",
                            width: "200px",
                            borderRadius: "5px",
                            cursor: "pointer",
                            backgroundColor:
                                selectedId === card.id ? "#e0f2fe" : "white",
                            transition: "0.3s"
                        }}
                    >
                        <h3>{card.title}</h3>
                        <p>{card.description}</p>
                    </div>
                ))}
            </div>

            {selectedId && (
                <p style={{ marginTop: "20px" }}>
                    Selected Card: {selectedId}
                </p>
            )}
        </div>
    );
};





export const Task19 = () => {

    const cardData = [
        { id: 1, title: "Card 1", description: "This is the first card." },
        { id: 2, title: "Card 2", description: "This is the second card." },
        { id: 3, title: "Card 3", description: "This is the third card." }
    ];

    const [selectedId, setSelectedId] = useState(null);

    const handleSelect = (id) => {
        // If same card clicked → unselect it
        if (selectedId === id) {
            setSelectedId(null);
        } else {
            setSelectedId(id);
        }
    };

    return (
        <div style={{ padding: "40px", fontFamily: "Arial" }}>
            <h1>19. Unselect Previously Selected Card.</h1>

            <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
                {cardData.map((card) => (
                    <div
                        key={card.id}
                        onClick={() => handleSelect(card.id)}
                        style={{
                            border: selectedId === card.id
                                ? "2px solid green"
                                : "1px solid #ccc",
                            padding: "20px",
                            width: "200px",
                            borderRadius: "5px",
                            cursor: "pointer",
                            backgroundColor:
                                selectedId === card.id ? "#dcfce7" : "white",
                            transition: "0.3s"
                        }}
                    >
                        <h3>{card.title}</h3>
                        <p>{card.description}</p>
                    </div>
                ))}
            </div>

            {selectedId && (
                <p style={{ marginTop: "20px" }}>
                    Selected Card: {selectedId}
                </p>
            )}
        </div>
    );
};







export const Task20 = () => {

    const cardData = [
        { id: 1, title: "Card 1", description: "This is the first card.", price: "₹1000" },
        { id: 2, title: "Card 2", description: "This is the second card.", price: "₹2000" },
        { id: 3, title: "Card 3", description: "This is the third card.", price: "₹3000" }
    ];

    const [selectedCard, setSelectedCard] = useState(null);

    return (
        <div style={{ padding: "40px", fontFamily: "Arial" }}>
            <h1>20. Show Selected Card Details.</h1>

            {/* Cards */}
            <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
                {cardData.map((card) => (
                    <div
                        key={card.id}
                        onClick={() => setSelectedCard(card)}
                        style={{
                            border: selectedCard?.id === card.id
                                ? "2px solid blue"
                                : "1px solid #ccc",
                            padding: "20px",
                            width: "200px",
                            borderRadius: "5px",
                            cursor: "pointer",
                            backgroundColor:
                                selectedCard?.id === card.id ? "#e0f2fe" : "white",
                            transition: "0.3s"
                        }}
                    >
                        <h3>{card.title}</h3>
                        <p>{card.description}</p>
                    </div>
                ))}
            </div>

            {/* Selected Card Details */}
            {selectedCard && (
                <div
                    style={{
                        marginTop: "30px",
                        padding: "20px",
                        border: "2px solid #2563eb",
                        borderRadius: "8px",
                        backgroundColor: "#f0f9ff",
                        width: "300px"
                    }}
                >
                    <h2>Selected Card Details</h2>
                    <p><strong>ID:</strong> {selectedCard.id}</p>
                    <p><strong>Title:</strong> {selectedCard.title}</p>
                    <p><strong>Description:</strong> {selectedCard.description}</p>
                    <p><strong>Price:</strong> {selectedCard.price}</p>
                </div>
            )}
        </div>
    );
};












export const Task21 = () => {

    const data = [
        { id: 1, title: "Product 1", description: "Description of Product 1" },
        { id: 2, title: "Product 2", description: "Description of Product 2" },
        { id: 3, title: "Product 3", description: "Description of Product 3" }
    ];

    const [isCardView, setIsCardView] = useState(true);

    return (
        <div style={{ padding: "40px", fontFamily: "Arial" }}>
            <h1>21. Toggle Between Card View and List View.</h1>

            {/* Toggle Button */}
            <button
                onClick={() => setIsCardView(!isCardView)}
                style={{
                    padding: "10px 20px",
                    marginBottom: "20px",
                    cursor: "pointer"
                }}
            >
                {isCardView ? "Switch to List View" : "Switch to Card View"}
            </button>

            {/* Display Section */}
            {isCardView ? (
                // Card View
                <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
                    {data.map((item) => (
                        <div
                            key={item.id}
                            style={{
                                border: "1px solid #ccc",
                                padding: "20px",
                                width: "200px",
                                borderRadius: "8px"
                            }}
                        >
                            <h3>{item.title}</h3>
                            <p>{item.description}</p>
                        </div>
                    ))}
                </div>
            ) : (
                // List View
                <ul style={{ listStyle: "none", padding: 0 }}>
                    {data.map((item) => (
                        <li
                            key={item.id}
                            style={{
                                borderBottom: "1px solid #ccc",
                                padding: "10px 0"
                            }}
                        >
                            <strong>{item.title}</strong> – {item.description}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};








export const Task22 = () => {

    const cards = [
        { id: 1, title: "Card 1", description: "First card description" },
        { id: 2, title: "Card 2", description: "Second card description" },
        { id: 3, title: "Card 3", description: "Third card description" },
        { id: 4, title: "Card 4", description: "Fourth card description" }
    ];

    return (
        <div style={{ padding: "40px", fontFamily: "Arial" }}>
            <h1>22. Display Count of Total Cards.</h1>

            {/* Total Count */}
            <h2>Total Cards: {cards.length}</h2>

            {/* Cards */}
            <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
                {cards.map((card) => (
                    <div
                        key={card.id}
                        style={{
                            border: "1px solid #ccc",
                            padding: "20px",
                            width: "200px",
                            borderRadius: "6px"
                        }}
                    >
                        <h3>{card.title}</h3>
                        <p>{card.description}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};



export const Task23 = () => {

    const [category, setCategory] = useState("All");

    const items = [
        { id: 1, name: "Apple", category: "Fruits" },
        { id: 2, name: "Banana", category: "Fruits" },
        { id: 3, name: "Carrot", category: "Vegetables" },
        { id: 4, name: "Potato", category: "Vegetables" }
    ];

    const filteredItems =
        category === "All"
            ? items
            : items.filter(item => item.category === category);

    return (
        <div style={{ padding: "40px" }}>
            <h1>23. Filter cards using category buttons</h1>

            <div style={{ marginBottom: "20px" }}>
                <button onClick={() => setCategory("All")}>All</button>
                <button onClick={() => setCategory("Fruits")}>Fruits</button>
                <button onClick={() => setCategory("Vegetables")}>Vegetables</button>
            </div>

            <div style={{ display: "flex", gap: "15px" }}>
                {filteredItems.map(item => (
                    <div
                        key={item.id}
                        style={{
                            border: "1px solid #ccc",
                            padding: "15px",
                            borderRadius: "8px",
                            width: "120px"
                        }}
                    >
                        <h3>{item.name}</h3>
                        <p>{item.category}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};



export const Task24 = () => {

    const categories = ["All", "Fruits", "Vegetables"];
    const [active, setActive] = useState("All");

    return (
        <div style={{ padding: "40px" }}>
            <h1>24. Highlight active category button.</h1>

            {categories.map(cat => (
                <button
                    key={cat}
                    onClick={() => setActive(cat)}
                    style={{
                        margin: "5px",
                        background: active === cat ? "blue" : "lightgray",
                        color: active === cat ? "white" : "black"
                    }}
                >
                    {cat}
                </button>
            ))}
        </div>
    );
};




export const Task25 = () => {

    const [category, setCategory] = useState("All");

    const items = [
        { id: 1, name: "Apple", category: "Fruits" },
        { id: 2, name: "Banana", category: "Fruits" },
        { id: 3, name: "Carrot", category: "Vegetables" },
        { id: 4, name: "Potato", category: "Vegetables" }
    ];

    const filteredItems =
        category === "All"
            ? items
            : items.filter(item => item.category === category);

    const resetFilter = () => {
        setCategory("All");
    };

    return (
        <div style={{ padding: "40px" }}>
            <h1>25. Reset filters using reset button</h1>

            <p><strong>Selected:</strong> {category}</p>

            <div style={{ marginBottom: "20px" }}>
                <button onClick={() => setCategory("Fruits")}>Fruits</button>
                <button onClick={() => setCategory("Vegetables")}>Vegetables</button>
                <button onClick={resetFilter}>Reset</button>
            </div>

            <div style={{ display: "flex", gap: "15px" }}>
                {filteredItems.map(item => (
                    <div
                        key={item.id}
                        style={{
                            border: "1px solid #ccc",
                            padding: "15px",
                            borderRadius: "8px",
                            width: "120px"
                        }}
                    >
                        <h3>{item.name}</h3>
                        <p>{item.category}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};





export const Task26 = () => {

    const [category, setCategory] = useState("All");

    const items = [
        { id: 1, name: "Apple", category: "Fruits" },
        { id: 2, name: "Banana", category: "Fruits" },
        { id: 3, name: "Carrot", category: "Vegetables" },
        { id: 4, name: "Potato", category: "Vegetables" }
    ];

    const filteredItems =
        category === "All"
            ? items
            : items.filter(item => item.category === category);

    return (
        <div style={{ padding: "40px" }}>
            <h1>26. Show "No results found" UI when list is empty</h1>

            <div style={{ marginBottom: "20px" }}>
                <button onClick={() => setCategory("All")}>All</button>
                <button onClick={() => setCategory("Fruits")}>Fruits</button>
                <button onClick={() => setCategory("Vegetables")}>Vegetables</button>
                <button onClick={() => setCategory("Dairy")}>Dairy</button> {/* Example of empty category */}
            </div>

            {filteredItems.length === 0 ? (
                <p style={{ color: "red", fontWeight: "bold" }}>No results found</p>
            ) : (
                <div style={{ display: "flex", gap: "15px" }}>
                    {filteredItems.map(item => (
                        <div
                            key={item.id}
                            style={{
                                border: "1px solid #ccc",
                                padding: "15px",
                                borderRadius: "8px",
                                width: "120px"
                            }}
                        >
                            <h3>{item.name}</h3>
                            <p>{item.category}</p>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};







export const Task27 = () => {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);

    // Simulate fetching data
    useEffect(() => {
        setLoading(true);
        const timer = setTimeout(() => {
            setItems([
                { id: 1, name: "Apple", category: "Fruits" },
                { id: 2, name: "Banana", category: "Fruits" },
                { id: 3, name: "Carrot", category: "Vegetables" },
                { id: 4, name: "Potato", category: "Vegetables" }
            ]);
            setLoading(false);
        }, 2000); // 2-second delay to simulate loading

        return () => clearTimeout(timer);
    }, []);

    return (
        <div style={{ padding: "40px" }}>
            <h1>27. Display placeholder UI while loading data</h1>

            {loading ? (
                <div style={{ display: "flex", gap: "15px" }}>
                    {[1, 2, 3, 4].map((placeholder) => (
                        <div
                            key={placeholder}
                            style={{
                                border: "1px solid #ccc",
                                padding: "15px",
                                borderRadius: "8px",
                                width: "120px",
                                backgroundColor: "#f0f0f0",
                                color: "#ccc",
                                textAlign: "center"
                            }}
                        >
                            Loading...
                        </div>
                    ))}
                </div>
            ) : (
                <div style={{ display: "flex", gap: "15px" }}>
                    {items.map((item) => (
                        <div
                            key={item.id}
                            style={{
                                border: "1px solid #ccc",
                                padding: "15px",
                                borderRadius: "8px",
                                width: "120px"
                            }}
                        >
                            <h3>{item.name}</h3>
                            <p>{item.category}</p>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};








export const Task28 = () => {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);

    // Simulate fetching data with a delay
    useEffect(() => {
        setLoading(true);
        const timer = setTimeout(() => {
            setItems([
                { id: 1, name: "Apple", category: "Fruits" },
                { id: 2, name: "Banana", category: "Fruits" },
                { id: 3, name: "Carrot", category: "Vegetables" },
                { id: 4, name: "Potato", category: "Vegetables" }
            ]);
            setLoading(false);
        }, 3000); // 3-second delay

        return () => clearTimeout(timer);
    }, []);

    return (
        <div style={{ padding: "40px" }}>
            <h1>28. Replace placeholder with content after delay</h1>

            <div style={{ display: "flex", gap: "15px" }}>
                {loading
                    ? // Show placeholder cards
                      [1, 2, 3, 4].map((placeholder) => (
                          <div
                              key={placeholder}
                              style={{
                                  border: "1px solid #ccc",
                                  padding: "15px",
                                  borderRadius: "8px",
                                  width: "120px",
                                  backgroundColor: "#f0f0f0",
                                  color: "#ccc",
                                  textAlign: "center",
                                  animation: "pulse 1.5s infinite"
                              }}
                          >
                              Loading...
                          </div>
                      ))
                    : // Show actual content
                      items.map((item) => (
                          <div
                              key={item.id}
                              style={{
                                  border: "1px solid #ccc",
                                  padding: "15px",
                                  borderRadius: "8px",
                                  width: "120px"
                              }}
                          >
                              <h3>{item.name}</h3>
                              <p>{item.category}</p>
                          </div>
                      ))}
            </div>

            {/* Optional simple pulse animation */}
            <style>
                {`
                @keyframes pulse {
                    0% { opacity: 1; }
                    50% { opacity: 0.4; }
                    100% { opacity: 1; }
                }
                `}
            </style>
        </div>
    );
};







export const Task29 = () => {
    const [items, setItems] = useState([
        { id: 1, name: "Apple", category: "Fruits" },
        { id: 2, name: "Banana", category: "Fruits" },
        { id: 3, name: "Carrot", category: "Vegetables" },
        { id: 4, name: "Potato", category: "Vegetables" }
    ]);

    const [newItemName, setNewItemName] = useState("");
    const [newItemCategory, setNewItemCategory] = useState("Fruits");

    // Add new item
    const handleAdd = () => {
        if (newItemName.trim() === "") return;
        const newItem = {
            id: Date.now(), // unique id
            name: newItemName,
            category: newItemCategory
        };
        setItems([...items, newItem]);
        setNewItemName("");
    };

    // Remove item
    const handleRemove = (id) => {
        setItems(items.filter(item => item.id !== id));
    };

    return (
        <div style={{ padding: "40px" }}>
            <h1>29. Add and remove items visually from UI</h1>

            <div style={{ marginBottom: "20px" }}>
                <input
                    type="text"
                    placeholder="Item name"
                    value={newItemName}
                    onChange={(e) => setNewItemName(e.target.value)}
                    style={{ marginRight: "10px", padding: "5px" }}
                />
                <select
                    value={newItemCategory}
                    onChange={(e) => setNewItemCategory(e.target.value)}
                    style={{ marginRight: "10px", padding: "5px" }}
                >
                    <option value="Fruits">Fruits</option>
                    <option value="Vegetables">Vegetables</option>
                </select>
                <button onClick={handleAdd}>Add Item</button>
            </div>

            <div style={{ display: "flex", gap: "15px", flexWrap: "wrap" }}>
                {items.length === 0 ? (
                    <p style={{ color: "red" }}>No items available</p>
                ) : (
                    items.map(item => (
                        <div
                            key={item.id}
                            style={{
                                border: "1px solid #ccc",
                                padding: "15px",
                                borderRadius: "8px",
                                width: "140px",
                                position: "relative"
                            }}
                        >
                            <h3>{item.name}</h3>
                            <p>{item.category}</p>
                            <button
                                onClick={() => handleRemove(item.id)}
                                style={{
                                    position: "absolute",
                                    top: "5px",
                                    right: "5px",
                                    backgroundColor: "red",
                                    color: "#fff",
                                    border: "none",
                                    borderRadius: "50%",
                                    width: "24px",
                                    height: "24px",
                                    cursor: "pointer"
                                }}
                            >
                                ×
                            </button>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};






   
import { CSSTransition, TransitionGroup } from "react-transition-group";
import "./test.css";

export const Task30 = () => {
  const [items, setItems] = useState(["Apple", "Mango", "Orange"]);
  const [input, setInput] = useState("");

  const addItem = () => {
    if (input.trim() !== "") {
      setItems([...items, input]);
      setInput("");
    }
  };

  const removeItem = (itemToRemove) => {
    setItems(items.filter((item) => item !== itemToRemove));
  };

  return (
    <div style={{ width: "400px", margin: "30px auto", textAlign: "center" }}>
      <h1>30.Animate Item Appearance & Removal</h1>

      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Enter item"
      />
      <button onClick={addItem}>Add</button>

      <TransitionGroup>
        {items.map((item) => (
          <CSSTransition key={item} timeout={300} classNames="fade">
            <div
              style={{
                margin: "10px",
                padding: "10px",
                background: "#4CAF50",
                color: "white",
                cursor: "pointer",
              }}
              onClick={() => removeItem(item)}
            >
              {item} (Click to remove)
            </div>
          </CSSTransition>
        ))}
      </TransitionGroup>
    </div>
  );
}







import "./floating.css";

export const Task31 = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  return (
    <div className="container">
      <h1>31. Floating Label Input Fields</h1>

      <div className="input-group">
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <label>Name</label>
      </div>

      <div className="input-group">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <label>Email</label>
      </div>
    </div>
  );
};












export const Task32 = () => {
  const [focused, setFocused] = useState(null);

  const inputStyle = (name) => ({
    padding: "12px",
    fontSize: "16px",
    borderRadius: "6px",
    outline: "none",
    border: focused === name ? "2px solid #4CAF50" : "2px solid #ccc",
    boxShadow:
      focused === name ? "0 0 8px rgba(76,175,80,0.4)" : "none",
    transition: "all 0.3s ease",
    marginBottom: "20px",
    width: "250px"
  });

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h1>32. Highlight Input Border on Focus</h1>

      <input
        type="text"
        placeholder="Enter Name"
        style={inputStyle("name")}
        onFocus={() => setFocused("name")}
        onBlur={() => setFocused(null)}
      />

      <br />

      <input
        type="email"
        placeholder="Enter Email"
        style={inputStyle("email")}
        onFocus={() => setFocused("email")}
        onBlur={() => setFocused(null)}
      />

      <br />

      <input
        type="password"
        placeholder="Enter Password"
        style={inputStyle("password")}
        onFocus={() => setFocused("password")}
        onBlur={() => setFocused(null)}
      />
    </div>
  );
};





export const Task33 = () => {
  const [value, setValue] = useState("");

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h1>33. Show Helper Text While Typing</h1>

      <input
        type="text"
        placeholder="Enter username"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        style={{
          padding: "12px",
          fontSize: "16px",
          borderRadius: "6px",
          border: "2px solid #ccc",
          outline: "none",
          width: "250px"
        }}
      />

      {value && (
        <p
          style={{
            marginTop: "8px",
            fontSize: "14px",
            color: "#4CAF50"
          }}
        >
          You are typing: {value.length} characters
        </p>
      )}
    </div>
  );
};







export const Task34 = () => {
  const [value, setValue] = useState("");
  const [touched, setTouched] = useState(false);

  const showError = touched && value.trim() === "";

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h1>34. Show Error Message Only After Blur</h1>

      <input
        type="text"
        placeholder="Enter your name"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onBlur={() => setTouched(true)}
        style={{
          padding: "12px",
          fontSize: "16px",
          borderRadius: "6px",
          width: "250px",
          outline: "none",
          border: showError ? "2px solid red" : "2px solid #ccc",
          transition: "0.3s"
        }}
      />

      {showError && (
        <p style={{ color: "red", fontSize: "14px", marginTop: "8px" }}>
          Name is required.
        </p>
      )}
    </div>
  );
};










export const Task35 = () => {
  const [value, setValue] = useState("");

  const isDisabled = value.trim() === "";

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h1>35. Disable Submit Button Until Input is Filled</h1>

      <input
        type="text"
        placeholder="Enter your name"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        style={{
          padding: "12px",
          fontSize: "16px",
          borderRadius: "6px",
          width: "250px",
          outline: "none",
          border: "2px solid #ccc",
          marginBottom: "20px"
        }}
      />

      <br />

      <button
        disabled={isDisabled}
        style={{
          padding: "10px 20px",
          fontSize: "16px",
          borderRadius: "6px",
          border: "none",
          cursor: isDisabled ? "not-allowed" : "pointer",
          backgroundColor: isDisabled ? "#ccc" : "#4CAF50",
          color: "white",
          transition: "0.3s"
        }}
      >
        Submit
      </button>
    </div>
  );
};






export const Task36 = () => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h1>36. Toggle Password Visibility Icon</h1>

      <div
        style={{
          position: "relative",
          display: "inline-block",
          width: "250px"
        }}
      >
        <input
          type={showPassword ? "text" : "password"}
          placeholder="Enter password"
          style={{
            padding: "12px",
            fontSize: "16px",
            borderRadius: "6px",
            width: "100%",
            outline: "none",
            border: "2px solid #ccc"
          }}
        />

        <span
          onClick={() => setShowPassword(!showPassword)}
          style={{
            position: "absolute",
            right: "10px",
            top: "50%",
            transform: "translateY(-50%)",
            cursor: "pointer",
            fontSize: "18px"
          }}
        >
          {showPassword ? "🙈" : "👁️"}
        </span>
      </div>
    </div>
  );
};






export const Task37 = () => {
  const [password, setPassword] = useState("");

  const getStrength = () => {
    if (password.length === 0) return "";
    if (password.length < 6) return "Weak";
    if (password.length < 10) return "Medium";
    return "Strong";
  };

  const getColor = () => {
    if (password.length === 0) return "";
    if (password.length < 6) return "red";
    if (password.length < 10) return "orange";
    return "green";
  };

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h1>37. Display Password Strength</h1>

      <input
        type="password"
        placeholder="Enter password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        style={{
          padding: "12px",
          fontSize: "16px",
          borderRadius: "6px",
          width: "250px",
          outline: "none",
          border: "2px solid #ccc"
        }}
      />

      {password && (
        <p
          style={{
            marginTop: "10px",
            fontWeight: "bold",
            color: getColor()
          }}
        >
          Strength: {getStrength()}
        </p>
      )}
    </div>
  );
};




export const Task38 = () => {
  const [name, setName] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault(); // prevent page reload
    if (name.trim() !== "") {
      setSubmitted(true);
      setName("");
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h1>38. Show Success Message After Form Submit</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            setSubmitted(false); // reset message while typing
          }}
          style={{
            padding: "12px",
            fontSize: "16px",
            borderRadius: "6px",
            width: "250px",
            outline: "none",
            border: "2px solid #ccc",
            marginBottom: "15px"
          }}
        />

        <br />

        <button
          type="submit"
          style={{
            padding: "10px 20px",
            fontSize: "16px",
            borderRadius: "6px",
            border: "none",
            cursor: "pointer",
            backgroundColor: "#4CAF50",
            color: "white"
          }}
        >
          Submit
        </button>
      </form>

      {submitted && (
        <p
          style={{
            marginTop: "15px",
            color: "green",
            fontWeight: "bold"
          }}
        >
          ✅ Form submitted successfully!
        </p>
      )}
    </div>
  );
};






export const Task39 = () => {
  const [name, setName] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name.trim() !== "") {
      setSubmitted(true);
      setName("");
    }
  };

  // Auto-clear message after 3 seconds
  useEffect(() => {
    if (submitted) {
      const timer = setTimeout(() => {
        setSubmitted(false);
      }, 3000);

      return () => clearTimeout(timer); // cleanup
    }
  }, [submitted]);

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h1>39. Auto-clear Success Message After Delay</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{
            padding: "12px",
            fontSize: "16px",
            borderRadius: "6px",
            width: "250px",
            outline: "none",
            border: "2px solid #ccc",
            marginBottom: "15px"
          }}
        />

        <br />

        <button
          type="submit"
          style={{
            padding: "10px 20px",
            fontSize: "16px",
            borderRadius: "6px",
            border: "none",
            cursor: "pointer",
            backgroundColor: "#4CAF50",
            color: "white"
          }}
        >
          Submit
        </button>
      </form>

      {submitted && (
        <p
          style={{
            marginTop: "15px",
            color: "green",
            fontWeight: "bold"
          }}
        >
          ✅ Form submitted successfully!
        </p>
      )}
    </div>
  );
};





export const Task40 = () => {
  const [name, setName] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name.trim() !== "") {
      setSubmitted(true);
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h1>40. Disable Form Inputs After Submission</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter your name"
          value={name}
          disabled={submitted}
          onChange={(e) => setName(e.target.value)}
          style={{
            padding: "12px",
            fontSize: "16px",
            borderRadius: "6px",
            width: "250px",
            outline: "none",
            border: "2px solid #ccc",
            marginBottom: "15px",
            backgroundColor: submitted ? "#f2f2f2" : "white",
            cursor: submitted ? "not-allowed" : "text"
          }}
        />

        <br />

        <button
          type="submit"
          disabled={submitted}
          style={{
            padding: "10px 20px",
            fontSize: "16px",
            borderRadius: "6px",
            border: "none",
            cursor: submitted ? "not-allowed" : "pointer",
            backgroundColor: submitted ? "#ccc" : "#4CAF50",
            color: "white"
          }}
        >
          Submit
        </button>
      </form>

      {submitted && (
        <p
          style={{
            marginTop: "15px",
            color: "green",
            fontWeight: "bold"
          }}
        >
          ✅ Form submitted successfully! Inputs are now disabled.
        </p>
      )}
    </div>
  );
};





export const Task41 = () => {
  const [activeTab, setActiveTab] = useState("Home");

  const tabStyle = (tab) => ({
    padding: "10px 20px",
    cursor: "pointer",
    borderBottom: activeTab === tab ? "3px solid #4CAF50" : "3px solid transparent",
    fontWeight: activeTab === tab ? "bold" : "normal",
    color: activeTab === tab ? "#4CAF50" : "#555",
    transition: "0.3s"
  });

  const contentStyle = {
    marginTop: "20px",
    padding: "20px",
    border: "1px solid #ddd",
    borderRadius: "6px",
    width: "300px",
    marginInline: "auto"
  };

  return (
    <div style={{ textAlign: "center", marginTop: "80px" }}>
      <h1>41. Create Tab Navigation UI</h1>

      <div style={{ display: "flex", justifyContent: "center", gap: "20px" }}>
        <div style={tabStyle("Home")} onClick={() => setActiveTab("Home")}>
          Home
        </div>
        <div style={tabStyle("About")} onClick={() => setActiveTab("About")}>
          About
        </div>
        <div style={tabStyle("Contact")} onClick={() => setActiveTab("Contact")}>
          Contact
        </div>
      </div>

      <div style={contentStyle}>
        {activeTab === "Home" && <p>🏠 Welcome to the Home page.</p>}
        {activeTab === "About" && <p>ℹ️ This is the About section.</p>}
        {activeTab === "Contact" && <p>📞 Contact us at example@email.com.</p>}
      </div>
    </div>
  );
};








export const Task42 = () => {
  const [activeTab, setActiveTab] = useState("Tab1");

  const tabs = ["Tab1", "Tab2", "Tab3"];

  return (
    <div style={{ textAlign: "center", marginTop: "80px" }}>
      <h1>42. Highlight Active Tab with Underline</h1>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "30px",
          borderBottom: "2px solid #ddd",
          paddingBottom: "10px"
        }}
      >
        {tabs.map((tab) => (
          <div
            key={tab}
            onClick={() => setActiveTab(tab)}
            style={{
              cursor: "pointer",
              paddingBottom: "5px",
              fontWeight: activeTab === tab ? "bold" : "normal",
              color: activeTab === tab ? "#4CAF50" : "#555",
              borderBottom:
                activeTab === tab
                  ? "3px solid #4CAF50"
                  : "3px solid transparent",
              transition: "0.3s"
            }}
          >
            {tab}
          </div>
        ))}
      </div>

      <div
        style={{
          marginTop: "20px",
          padding: "20px",
          border: "1px solid #ddd",
          width: "300px",
          marginInline: "auto",
          borderRadius: "6px"
        }}
      >
        <p>Currently Selected: {activeTab}</p>
      </div>
    </div>
  );
};






export const Task43 = () => {
  const [activeTab, setActiveTab] = useState("Home");

  const tabs = ["Home", "Profile", "Settings"];

  const getContent = () => {
    switch (activeTab) {
      case "Home":
        return "🏠 Welcome to the Home page.";
      case "Profile":
        return "👤 This is your Profile section.";
      case "Settings":
        return "⚙️ Manage your Settings here.";
      default:
        return "";
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "80px" }}>
      <h1>43. Switch Content When Tab Changes</h1>

      {/* Tabs */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "30px",
          borderBottom: "2px solid #ddd",
          paddingBottom: "10px"
        }}
      >
        {tabs.map((tab) => (
          <div
            key={tab}
            onClick={() => setActiveTab(tab)}
            style={{
              cursor: "pointer",
              paddingBottom: "5px",
              fontWeight: activeTab === tab ? "bold" : "normal",
              color: activeTab === tab ? "#4CAF50" : "#555",
              borderBottom:
                activeTab === tab
                  ? "3px solid #4CAF50"
                  : "3px solid transparent",
              transition: "0.3s"
            }}
          >
            {tab}
          </div>
        ))}
      </div>

      {/* Content */}
      <div
        style={{
          marginTop: "20px",
          padding: "20px",
          border: "1px solid #ddd",
          borderRadius: "6px",
          width: "300px",
          marginInline: "auto"
        }}
      >
        <p>{getContent()}</p>
      </div>
    </div>
  );
};







export const Task44 = () => {
  const [currentStep, setCurrentStep] = useState(1);

  const steps = [1, 2, 3, 4];

  return (
    <div style={{ textAlign: "center", marginTop: "80px" }}>
      <h1>44. Create a Step Indicator UI</h1>

      {/* Step Circles */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: "20px",
          marginBottom: "30px"
        }}
      >
        {steps.map((step, index) => (
          <React.Fragment key={step}>
            <div
              style={{
                width: "40px",
                height: "40px",
                borderRadius: "50%",
                backgroundColor:
                  step <= currentStep ? "#4CAF50" : "#ddd",
                color: "white",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: "bold",
                transition: "0.3s"
              }}
            >
              {step}
            </div>

            {index < steps.length - 1 && (
              <div
                style={{
                  width: "40px",
                  height: "4px",
                  backgroundColor:
                    step < currentStep ? "#4CAF50" : "#ddd",
                  transition: "0.3s"
                }}
              />
            )}
          </React.Fragment>
        ))}
      </div>

      {/* Buttons */}
      <button
        onClick={() =>
          setCurrentStep((prev) => (prev > 1 ? prev - 1 : prev))
        }
        style={{
          padding: "8px 15px",
          marginRight: "10px",
          borderRadius: "5px",
          border: "none",
          cursor: "pointer"
        }}
      >
        Previous
      </button>

      <button
        onClick={() =>
          setCurrentStep((prev) (prev < steps.length ? prev + 1 : prev))
        }
        style={{
          padding: "8px 15px",
          borderRadius: "5px",
          border: "none",
          cursor: "pointer",
          backgroundColor: "#4CAF50",
          color: "white"
        }}
      >
        Next
      </button>

      <p style={{ marginTop: "20px" }}>
        Current Step: {currentStep}
      </p>
    </div>
  );
};











export const Task45 = () => {
  const [currentStep, setCurrentStep] = useState(1);

  const steps = ["Step 1", "Step 2", "Step 3", "Step 4"];

  return (
    <div style={{ textAlign: "center", marginTop: "80px" }}>
      <h1>45. Highlight Completed Steps</h1>

      {/* Step Indicator */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: "20px",
          marginBottom: "30px"
        }}
      >
        {steps.map((step, index) => {
          const stepNumber = index + 1;
          const isCompleted = stepNumber < currentStep;
          const isActive = stepNumber === currentStep;

          return (
            <React.Fragment key={step}>
              <div
                style={{
                  width: "45px",
                  height: "45px",
                  borderRadius: "50%",
                  backgroundColor: isCompleted
                    ? "#4CAF50"
                    : isActive
                    ? "#2196F3"
                    : "#ddd",
                  color: "white",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: "bold",
                  transition: "0.3s"
                }}
              >
                {isCompleted ? "✔" : stepNumber}
              </div>

              {index < steps.length - 1 && (
                <div
                  style={{
                    width: "50px",
                    height: "4px",
                    backgroundColor:
                      stepNumber < currentStep ? "#4CAF50" : "#ddd",
                    transition: "0.3s"
                  }}
                />
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* Buttons */}
      <button
        onClick={() =>
          setCurrentStep((prev) => (prev > 1 ? prev - 1 : prev))
        }
        style={{
          padding: "8px 15px",
          marginRight: "10px",
          borderRadius: "5px",
          border: "none",
          cursor: "pointer"
        }}
      >
        Previous
      </button>

      <button
        onClick={() =>
          setCurrentStep((prev) =>
            prev < steps.length ? prev + 1 : prev
          )
        }
        style={{
          padding: "8px 15px",
          borderRadius: "5px",
          border: "none",
          cursor: "pointer",
          backgroundColor: "#4CAF50",
          color: "white"
        }}
      >
        Next
      </button>

      <p style={{ marginTop: "20px" }}>
        Current Step: {currentStep}
      </p>
    </div>
  );
};






export const Task46 = () => {
  const [showPopup, setShowPopup] = useState(false);
  const [deleted, setDeleted] = useState(false);

  const handleDelete = () => {
    setDeleted(true);
    setShowPopup(false);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h1>46. Show Confirmation Popup Before Action</h1>

      {!deleted ? (
        <button
          onClick={() => setShowPopup(true)}
          style={{
            padding: "10px 20px",
            fontSize: "16px",
            borderRadius: "6px",
            border: "none",
            backgroundColor: "red",
            color: "white",
            cursor: "pointer"
          }}
        >
          Delete Item
        </button>
      ) : (
        <p style={{ color: "green", fontWeight: "bold" }}>
          ✅ Item Deleted Successfully!
        </p>
      )}

      {/* Confirmation Popup */}
      {showPopup && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundColor: "rgba(0,0,0,0.5)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center"
          }}
        >
          <div
            style={{
              backgroundColor: "white",
              padding: "20px",
              borderRadius: "8px",
              width: "300px",
              textAlign: "center"
            }}
          >
            <p style={{ marginBottom: "20px" }}>
              Are you sure you want to delete?
            </p>

            <button
              onClick={handleDelete}
              style={{
                padding: "8px 15px",
                marginRight: "10px",
                borderRadius: "5px",
                border: "none",
                backgroundColor: "red",
                color: "white",
                cursor: "pointer"
              }}
            >
              Yes
            </button>

            <button
              onClick={() => setShowPopup(false)}
              style={{
                padding: "8px 15px",
                borderRadius: "5px",
                border: "none",
                cursor: "pointer"
              }}
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
};








export const Task47 = () => {
  const [showPopup, setShowPopup] = useState(false);

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h1>47. Close Popup Using Cancel Button</h1>

      <button
        onClick={() => setShowPopup(true)}
        style={{
          padding: "10px 20px",
          fontSize: "16px",
          borderRadius: "6px",
          border: "none",
          backgroundColor: "#4CAF50",
          color: "white",
          cursor: "pointer"
        }}
      >
        Open Popup
      </button>

      {showPopup && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundColor: "rgba(0,0,0,0.5)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center"
          }}
        >
          <div
            style={{
              backgroundColor: "white",
              padding: "20px",
              borderRadius: "8px",
              width: "300px",
              textAlign: "center"
            }}
          >
            <p style={{ marginBottom: "20px" }}>
              This is a confirmation popup.
            </p>

            <button
              onClick={() => setShowPopup(false)}
              style={{
                padding: "8px 15px",
                borderRadius: "5px",
                border: "none",
                cursor: "pointer",
                backgroundColor: "red",
                color: "white"
              }}
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
};






export const Task48 = () => {
  const [loading, setLoading] = useState(false);

  const handleAction = () => {
    setLoading(true);

    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      alert("Action Completed!");
    }, 3000);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h1>48. Show Loading Spinner During Action</h1>

      <button
        onClick={handleAction}
        disabled={loading}
        style={{
          padding: "10px 20px",
          fontSize: "16px",
          borderRadius: "6px",
          border: "none",
          backgroundColor: loading ? "#ccc" : "#4CAF50",
          color: "white",
          cursor: loading ? "not-allowed" : "pointer",
          position: "relative"
        }}
      >
        {loading ? "Loading..." : "Start Action"}
      </button>

      {loading && (
        <div
          style={{
            marginTop: "20px",
            width: "40px",
            height: "40px",
            border: "5px solid #ddd",
            borderTop: "5px solid #4CAF50",
            borderRadius: "50%",
            animation: "spin 1s linear infinite",
            marginInline: "auto"
          }}
        />
      )}

      {/* Inline keyframe animation */}
      <style>
        {`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}
      </style>
    </div>
  );
};








export const Task49 = () => {
  const [status, setStatus] = useState("idle"); 
  // idle | loading | success

  const handleAction = () => {
    setStatus("loading");

    // Simulate API call
    setTimeout(() => {
      setStatus("success");
    }, 3000);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h1>49. Replace Spinner with Success Message</h1>

      <button
        onClick={handleAction}
        disabled={status === "loading"}
        style={{
          padding: "10px 20px",
          fontSize: "16px",
          borderRadius: "6px",
          border: "none",
          backgroundColor:
            status === "success" ? "#4CAF50" : "#2196F3",
          color: "white",
          cursor: status === "loading" ? "not-allowed" : "pointer"
        }}
      >
        {status === "idle" && "Start Action"}
        {status === "loading" && "Loading..."}
        {status === "success" && "Completed"}
      </button>

      {status === "loading" && (
        <div
          style={{
            marginTop: "20px",
            width: "40px",
            height: "40px",
            border: "5px solid #ddd",
            borderTop: "5px solid #2196F3",
            borderRadius: "50%",
            animation: "spin 1s linear infinite",
            marginInline: "auto"
          }}
        />
      )}

      {status === "success" && (
        <p
          style={{
            marginTop: "20px",
            color: "green",
            fontWeight: "bold",
            fontSize: "18px"
          }}
        >
          ✅ Action completed successfully!
        </p>
      )}

      <style>
        {`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}
      </style>
    </div>
  );
};











export const Task50 = () => {
  const [isOpen, setIsOpen] = useState(true);

  const toggleSidebar = () => {
    setIsOpen(!isOpen);
  };

  const resetUI = () => {
    setIsOpen(true); // Reset to initial state
  };

  return (
    <div style={{ display: "flex", height: "100vh", fontFamily: "Arial" }}>
      
      {/* Sidebar */}
      <div
        style={{
          width: isOpen ? "220px" : "70px",
          backgroundColor: "#2C3E50",
          color: "white",
          transition: "0.3s",
          padding: "20px 10px",
        }}
      >
        <button
          onClick={toggleSidebar}
          style={{
            marginBottom: "20px",
            padding: "8px",
            width: "100%",
            cursor: "pointer",
            border: "none",
            borderRadius: "5px",
            backgroundColor: "#34495E",
            color: "white",
          }}
        >
          {isOpen ? "Collapse <<" : ">>"}
        </button>

        {isOpen && (
          <ul style={{ listStyle: "none", padding: 0 }}>
            <li style={{ margin: "15px 0" }}>🏠 Home</li>
            <li style={{ margin: "15px 0" }}>📁 Projects</li>
            <li style={{ margin: "15px 0" }}>⚙ Settings</li>
          </ul>
        )}
      </div>

      {/* Main Content */}
      <div style={{ flex: 1, padding: "40px" }}>
        <h1>
          50. Reset UI to Initial State + Collapsible Sidebar with Toggle
        </h1>

        <p>
          Click the toggle button to collapse/expand the sidebar.
        </p>

        <button
          onClick={resetUI}
          style={{
            marginTop: "20px",
            padding: "10px 20px",
            backgroundColor: "#E74C3C",
            color: "white",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
          }}
        >
          Reset UI
        </button>
      </div>
    </div>
  );
};