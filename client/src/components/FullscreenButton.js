const FullscreenButton = ({ targetId, className }) => {
    const handleClick = () => {
        const elem = targetId ? document.getElementById(targetId) : document.documentElement;
        if (!elem) {
            alert(`Element with id '${targetId}' not found.`);
            return;
        }
        if (!document.fullscreenElement) {
            elem.requestFullscreen().catch(err => {
                alert(`Error attempting to enable full-screen mode: ${err.message} (${err.name})`)
            });
        } else {
            document.exitFullscreen();
        }
    };

    return (
        <button className={className} onClick={handleClick}>
            <img src="/full-screen.png" alt='Full Screen' width='50px'/>
        </button>
    );
};

export default FullscreenButton;