    // News faces: "+N" shows the faces it stands for; "−" hides them again.
    document.addEventListener('click', function (e) {
        var more = e.target.closest('.member-face-more');
        if (!more) return;
        var open = more.getAttribute('aria-expanded') !== 'true';
        var faces = more.parentNode.querySelectorAll('[data-extra]');
        Array.prototype.forEach.call(faces, function (face) {
            face.hidden = !open;
        });
        more.setAttribute('aria-expanded', open);
        more.textContent = open ? '\u2212' : more.getAttribute('data-more');
    });
