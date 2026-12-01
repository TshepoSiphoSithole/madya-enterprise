document.addEventListener('DOMContentLoaded', () => {

    // MOBILE NAVIGATION

    const toggle = document.querySelector('.menu-toggle');
    const nav = document.querySelector('.main-nav');

    if (toggle && nav) {

        toggle.addEventListener('click', () => {

            const isOpen = nav.classList.toggle('open');

            toggle.setAttribute(
                'aria-expanded',
                String(isOpen)
            );

            toggle.setAttribute(
                'aria-label',
                isOpen ? 'Close navigation' : 'Open navigation'
            );

            toggle.textContent = isOpen ? '×' : '☰';

        });

        nav.querySelectorAll('a').forEach(link => {

            link.addEventListener('click', () => {

                nav.classList.remove('open');

                toggle.setAttribute(
                    'aria-expanded',
                    'false'
                );

                toggle.textContent = '☰';

            });

        });

    }


    // AUTOMATIC COPYRIGHT YEAR

    document.querySelectorAll('[data-year]').forEach(el => {

        el.textContent = new Date().getFullYear();

    });


    // CONTACT FORM

    const form = document.getElementById('contactForm');

    if (form) {

        const params = new URLSearchParams(window.location.search);

        const subject = params.get('subject');

        if (subject) {

            form.querySelector('[name="type"]').value =

                subject.toLowerCase().includes('tender')
                    ? 'Tender or procurement enquiry'

                : subject.toLowerCase().includes('partnership')
                    ? 'Supplier partnership'

                : 'Request a quotation';

        }


        form.addEventListener('submit', event => {

            event.preventDefault();

            const data = new FormData(form);

            // REPLACE THIS WITH YOUR OFFICIAL BUSINESS EMAIL

            const emailAddress =
                'REPLACE-WITH-YOUR-BUSINESS-EMAIL';


            if (emailAddress.startsWith('REPLACE-')) {

                alert(
                    'The contact form is ready, but the business email address has not yet been configured. Please add your official email address in js/main.js.'
                );

                return;

            }


            const subjectLine = encodeURIComponent(
                'Madya Enterprise website: ' + data.get('type')
            );


            const body = encodeURIComponent(

                'Name: ' + data.get('name') + '\n' +

                'Email: ' + data.get('email') + '\n' +

                'Phone: ' + data.get('phone') + '\n' +

                'Enquiry type: ' + data.get('type') + '\n\n' +

                'Message:\n' + data.get('message')

            );


            window.location.href =
                `mailto:${emailAddress}?subject=${subjectLine}&body=${body}`;

        });

    }

});