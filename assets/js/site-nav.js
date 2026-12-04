/*
 * <site-nav> : the shared navigation bar for every page.
 *
 * Layout:  Ella Hung (home)  |  Work  About  |  Resume  LinkedIn
 *
 * Usage (place right after <body>):
 *   <site-nav page="home"></site-nav>       index.html
 *   <site-nav page="about"></site-nav>      about.html
 *   <site-nav page="project"></site-nav>    projects/*.html
 *   <script src="assets/js/site-nav.js"></script>   (use ../assets/... inside projects/)
 *
 * Edit the settings below to change the bar on every page at once.
 */
(function () {
    var NAME = 'Ella Hung';
    var LINKEDIN = 'https://www.linkedin.com/in/ellahung';
    var RESUME_FILE = 'assets/files/Chen-Ling,Hung.pdf';
    var RESUME_DOWNLOAD_NAME = 'Ella-Hung-CV.pdf';

    // Middle links: label, the anchor on the homepage, and (optionally) its own page
    var NAV_ITEMS = [
        { label: 'Work',  homeHash: '#portfolio' },
        { label: 'About', homeHash: '#about', page: 'about', href: 'about.html' }
    ];

    // Pages inside /projects/ need to go one folder up to reach the site root
    var base = /\/projects\//.test(window.location.pathname) ? '../' : '';

    function linkFor(item, page) {
        if (page === 'home') return item.homeHash;              // scroll on the same page
        if (item.page && item.href) return base + item.href;    // e.g. About page
        return base + 'index.html' + item.homeHash;             // jump to a homepage section
    }

    class SiteNav extends HTMLElement {
        connectedCallback() {
            var page = this.getAttribute('page') || 'project';

            var items = NAV_ITEMS.map(function (item) {
                var current = item.page && item.page === page;
                return (
                    '<li class="nav-item">' +
                        '<a class="nav-link" href="' + linkFor(item, page) + '"' +
                        (current ? ' aria-current="page"' : '') + '>' + item.label + '</a>' +
                    '</li>'
                );
            }).join('');

            var homeHref = page === 'home' ? '#home' : base + 'index.html';

            this.innerHTML =
                '<nav class="navbar navbar-expand-lg navbar-light fixed-top site-nav" data-spy="affix" data-offset-top="0" aria-label="Main">' +
                    '<div class="container">' +
                        '<a class="navbar-brand site-nav-name" href="' + homeHref + '">' + NAME + '</a>' +
                        '<button class="navbar-toggler" type="button" data-toggle="collapse" data-target="#navbarSupportedContent" ' +
                            'aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">' +
                            '<span class="navbar-toggler-icon"></span>' +
                        '</button>' +
                        '<div class="collapse navbar-collapse" id="navbarSupportedContent">' +
                            '<ul class="navbar-nav site-nav-links">' + items + '</ul>' +
                            '<div class="site-nav-actions">' +
                                '<a class="btn btn-primary rounded site-nav-resume" href="' + base + RESUME_FILE + '" download="' + RESUME_DOWNLOAD_NAME + '">Resume</a>' +
                                '<a class="site-nav-icon" href="' + LINKEDIN + '" target="_blank" rel="noopener" aria-label="LinkedIn"><i class="ti-linkedin"></i></a>' +
                            '</div>' +
                        '</div>' +
                    '</div>' +
                '</nav>';
        }
    }

    if (!customElements.get('site-nav')) {
        customElements.define('site-nav', SiteNav);
    }
})();
