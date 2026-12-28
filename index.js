window.onload = () => {
    document.querySelector(":root").addEventListener(
        "mousemove", 
        function(e) {
            // source: https://codehim.com/demo/zoom-image-on-mouseover-using-javascript/
            let magnified = document.querySelector("#bg-zoom"),
                x = e.pageX - this.offsetLeft,
                y = e.pageY - this.offsetTop,
                width = window.innerWidth/10

            const ZOOM = 3;
            magnified.style.backgroundSize = 500 * ZOOM + "px"
            magnified.style.backgroundPositionX = (magnified.offsetWidth/2 - x * ZOOM) + "px"
            magnified.style.backgroundPositionY = (magnified.offsetHeight/2 - y * ZOOM) + "px"

            magnified.style.width = width + "px"
            magnified.style.height = width + "px"
            magnified.style.left = x - width/2 + "px"
            magnified.style.top = y - width/2 + "px"
        }, 
        false
    );
    document.querySelector(":root").addEventListener("click", toggleBgZoom, false);
    document.querySelector("body").addEventListener("click", toggleBgZoom, false); // to cancel out the one above when cursor is not on root
}

function toggleBgZoom() {
    document.querySelector("#bg-zoom").style.opacity ^= 1 // bitwise XOR operator
}

async function copyText(value, id_copied) {
    await navigator.clipboard.writeText(value)
    document.getElementById(id_copied).innerText = "Copied 👍"
    setInterval(
        () => { document.getElementById(id_copied).innerText = "" },
        2000
    )
}
