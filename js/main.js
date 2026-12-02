
document.addEventListener('DOMContentLoaded', () => {

    // =====================================
    // MOBILE NAVIGATION
    // =====================================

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

                toggle.setAttribute(
                    'aria-label',
                    'Open navigation'
                );

                toggle.textContent = '☰';

            });

        });

    }


    // =====================================
    // AUTOMATIC COPYRIGHT YEAR
    // =====================================

    document.querySelectorAll('[data-year]').forEach(el => {

        el.textContent = new Date().getFullYear();

    });


    // =====================================
    // CONTACT FORM - FORMSPREE
    // =====================================

    const form = document.getElementById('contactForm');

    if (form) {

        const formEndpoint = 'https://formspree.io/f/mqpqrgly';

        const status = document.getElementById('contactStatus');

        const submitButton = document.getElementById('submitButton');


        // PRESELECT ENQUIRY TYPE FROM URL

        const params = new URLSearchParams(window.location.search);

        const subject = params.get('subject');

        const enquiryType = form.querySelector('[name="type"]');

        if (subject && enquiryType) {

            const value = subject.toLowerCase();

            if (value.includes('tender')) {

                enquiryType.value = 'Tender or Procurement Enquiry';

            } else if (value.includes('partnership')) {

                enquiryType.value = 'Supplier Partnership';

            } else if (value.includes('cctv')) {

                enquiryType.value = 'CCTV Installation';

            } else if (value.includes('alarm')) {

                enquiryType.value = 'Alarm System Installation';

            } else if (value.includes('fibre')) {

                enquiryType.value = 'Fibre Installation';

            } else {

                enquiryType.value = 'Request a Quotation';

            }

        }


        // SUBMIT FORM WITHOUT OPENING EMAIL APPLICATION

        form.addEventListener('submit', async (event) => {

            event.preventDefault();

            if (!form.reportValidity()) {
                return;
            }


            submitButton.disabled = true;

            submitButton.textContent = 'Sending...';


            if (status) {

                status.textContent = 'Sending your enquiry...';

                status.style.color = '#555';

            }


            try {

                const response = await fetch(formEndpoint, {

                    method: 'POST',

                    body: new FormData(form),

                    headers: {

                        'Accept': 'application/json'

                    }

                });


                const result = await response.json();


                if (!response.ok) {

                    throw new Error(
                        result.error || 'Unable to send your enquiry.'
                    );

                }


                // SUCCESS

                form.reset();

                if (status) {

                    status.textContent =
                        'Thank you! Your enquiry has been sent successfully. Madya Enterprise will be in touch.';

                    status.style.color = 'green';

                }


            } catch (error) {

                // ERROR

                console.error('Contact form error:', error);

                if (status) {

                    status.textContent =
                        'Sorry! We could not send your enquiry. Please try again later.';

                    status.style.color = 'red';

                }

            } finally {

                submitButton.disabled = false;

                submitButton.textContent = 'Send Enquiry';

            }

        });

    }

});
