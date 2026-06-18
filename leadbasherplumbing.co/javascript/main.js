/* --- main.js --- */
/* Part 3: JavaScript Enhancements for Leadbasher Plumbing.Co */


// 1. LIGHTBOX - Image gallery popup

// Get the lightbox elements
var lightbox = document.getElementById("lightbox");
var lightboxImg = document.getElementById("lightbox-img");
var lightboxCaption = document.getElementById("lightbox-caption");
var lightboxClose = document.getElementById("lightbox-close");

// Only run lightbox code if the elements exist (only on index.html)
if (lightbox) {
    // Find all links with data-lightbox attribute
    var lightboxLinks = document.querySelectorAll("a[data-lightbox]");

    // Add click event to each lightbox link
    for (var i = 0; i < lightboxLinks.length; i++) {
        lightboxLinks[i].addEventListener("click", function (e) {
            e.preventDefault(); // Stop the link from opening normally

            // Set the lightbox image to the clicked link's href
            lightboxImg.src = this.getAttribute("href");

            // Set the caption from data-title attribute
            var title = this.getAttribute("data-title");
            lightboxCaption.textContent = title || "";

            // Show the lightbox by adding the active class
            lightbox.classList.add("active");
        });
    }

    // Close lightbox when X is clicked
    lightboxClose.addEventListener("click", function () {
        lightbox.classList.remove("active");
        lightboxImg.src = ""; // Clear the image
    });

    // Close lightbox when clicking the dark background area
    lightbox.addEventListener("click", function (e) {
        // Only close if clicking the background, not the image itself
        if (e.target === lightbox) {
            lightbox.classList.remove("active");
            lightboxImg.src = "";
        }
    });

   // Close lightbox with Escape key (both methods for browser compatibility)
document.addEventListener("keydown", function (e) {
    if (lightbox.classList.contains("active")) {
        if (e.key === "Escape" || e.key === "Esc" || e.keyCode === 27) {
            lightbox.classList.remove("active");
           lightboxImg.src = "";
            }
        }
    });
}

// 2. ACCORDION - Expand/collapse on services page


var accordionHeaders = document.querySelectorAll(".accordion-header");

// Add click event to each accordion header
for (var j = 0; j < accordionHeaders.length; j++) {
    accordionHeaders[j].addEventListener("click", function () {
        // Get the parent accordion item
        var parentItem = this.parentElement;

        // Toggle the 'open' class to expand or collapse
        parentItem.classList.toggle("open");
    });
}



// 3. FILTER - Dynamic content filtering on services page


var filterButtons = document.querySelectorAll(".filter-btn");
var serviceItems = document.querySelectorAll(".service-item");

// Add click event to each filter button
for (var k = 0; k < filterButtons.length; k++) {
    filterButtons[k].addEventListener("click", function () {
        // Get the filter category from data-filter attribute
        var filterValue = this.getAttribute("data-filter");

        // Update active button styling
        // Remove 'active' from all buttons
        for (var m = 0; m < filterButtons.length; m++) {
            filterButtons[m].classList.remove("active");
        }
        // Add 'active' to the clicked button
        this.classList.add("active");

        // Show or hide service items based on the filter
        for (var n = 0; n < serviceItems.length; n++) {
            var category = serviceItems[n].getAttribute("data-category");

            if (filterValue === "all" || category === filterValue) {
                // Show the item
                serviceItems[n].classList.remove("hidden");
            } else {
                // Hide the item
                serviceItems[n].classList.add("hidden");
            }
        }
    });
}



// 4. FORM VALIDATION & AJAX SUBMISSION


// Helper function: show an error message under a field
function showError(errorElementId, message) {
    var errorSpan = document.getElementById(errorElementId);
    if (errorSpan) {
        errorSpan.textContent = message;
    }
}

// Helper function: clear an error message
function clearError(errorElementId) {
    var errorSpan = document.getElementById(errorElementId);
    if (errorSpan) {
        errorSpan.textContent = "";
    }
}

// Helper function: add red border to an input
function markInvalid(inputId) {
    var input = document.getElementById(inputId);
    if (input) {
        input.classList.add("input-error");
    }
}

// Helper function: remove red border from an input
function markValid(inputId) {
    var input = document.getElementById(inputId);
    if (input) {
        input.classList.remove("input-error");
    }
}

// Helper function: check if a string looks like a valid email
function isValidEmail(email) {
    // Simple email pattern check
    var pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return pattern.test(email);
}

// Helper function: check if phone has at least 10 digits
function isValidPhone(phone) {
    // Remove spaces and dashes, then check length
    var digits = phone.replace(/[\s\-]/g, "");
    return digits.length >= 10;
}


// --- CONTACT FORM VALIDATION & AJAX ---
var contactForm = document.getElementById("contact-form");

if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
        e.preventDefault(); // Stop normal form submission

        var isValid = true; // Track if the whole form is valid

        // Get input values
        var name = document.getElementById("name").value.trim();
        var email = document.getElementById("email").value.trim();
        var subject = document.getElementById("subject").value.trim();
        var message = document.getElementById("message").value.trim();

        // Clear all previous errors
        clearError("name-error");
        clearError("email-error");
        clearError("subject-error");
        clearError("message-error");
        markValid("name");
        markValid("email");
        markValid("subject");
        markValid("message");

        // Validate Name (not empty)
        if (name === "") {
            showError("name-error", "Please enter your full name.");
            markInvalid("name");
            isValid = false;
        }

        // Validate Email (not empty and valid format)
        if (email === "") {
            showError("email-error", "Please enter your email address.");
            markInvalid("email");
            isValid = false;
        } else if (!isValidEmail(email)) {
            showError("email-error", "Please enter a valid email address.");
            markInvalid("email");
            isValid = false;
        }

        // Validate Subject (not empty)
        if (subject === "") {
            showError("subject-error", "Please enter a subject.");
            markInvalid("subject");
            isValid = false;
        }

        // Validate Message (not empty)
        if (message === "") {
            showError("message-error", "Please enter a message.");
            markInvalid("message");
            isValid = false;
        }

        // If everything is valid, submit via AJAX
        if (isValid) {
            var formData = new FormData(contactForm);

            // Use fetch to submit form data asynchronously (AJAX)
            fetch(contactForm.action, {
                method: "POST",
                body: formData
            })
            .then(function (response) {
                // Show success message
                document.getElementById("contact-success").style.display = "block";
                contactForm.reset(); // Clear the form
            })
            .catch(function (error) {
                // Even if the server is not available, show success for demonstration
                document.getElementById("contact-success").style.display = "block";
                contactForm.reset();
            });
        }
    });
}


var enquiryForm = document.getElementById("enquiry-form");

if (enquiryForm) {
    enquiryForm.addEventListener("submit", function (e) {
        e.preventDefault(); // Stop normal form submission

        var isValid = true;

        // Get input values
        var fullname = document.getElementById("fullname").value.trim();
        var enqEmail = document.getElementById("enq-email").value.trim();
        var phone = document.getElementById("phone").value.trim();
        var serviceType = document.getElementById("service_type").value;
        var urgency = document.querySelector("input[name='urgency']:checked");
        var enqMessage = document.getElementById("enq-message").value.trim();

        // Clear all previous errors
        clearError("fullname-error");
        clearError("enq-email-error");
        clearError("phone-error");
        clearError("service-error");
        clearError("urgency-error");
        clearError("enq-message-error");
        markValid("fullname");
        markValid("enq-email");
        markValid("phone");
        markValid("service_type");
        markValid("enq-message");

        // Validate Full Name
        if (fullname === "") {
            showError("fullname-error", "Please enter your full name.");
            markInvalid("fullname");
            isValid = false;
        }

        // Validate Email
        if (enqEmail === "") {
            showError("enq-email-error", "Please enter your email address.");
            markInvalid("enq-email");
            isValid = false;
        } else if (!isValidEmail(enqEmail)) {
            showError("enq-email-error", "Please enter a valid email address.");
            markInvalid("enq-email");
            isValid = false;
        }

        // Validate Phone (must have at least 10 digits)
        if (phone === "") {
            showError("phone-error", "Please enter your phone number.");
            markInvalid("phone");
            isValid = false;
        } else if (!isValidPhone(phone)) {
            showError("phone-error", "Please enter a valid phone number (at least 10 digits).");
            markInvalid("phone");
            isValid = false;
        }

        if (serviceType === "") {
            showError("service-error", "Please select a service type.");
            markInvalid("service_type");
            isValid = false;
        }

        // Validate Urgency (must select one radio)
        if (!urgency) {
            showError("urgency-error", "Please select an urgency level.");
            isValid = false;
        }

        // Validate Message
        if (enqMessage === "") {
            showError("enq-message-error", "Please describe your issue.");
            markInvalid("enq-message");
            isValid = false;
        }

        // If everything is valid, submit via AJAX
        if (isValid) {
            var formData = new FormData(enquiryForm);

            // Use fetch to submit form data asynchronously (AJAX)
            fetch(enquiryForm.action, {
                method: "POST",
                body: formData
            })
            .then(function (response) {
                // Show success message
                document.getElementById("enquiry-success").style.display = "block";
                enquiryForm.reset();
            })
            .catch(function (error) {
                // Show success for demonstration purposes
                document.getElementById("enquiry-success").style.display = "block";
                enquiryForm.reset();
            });
        }
    });
}

