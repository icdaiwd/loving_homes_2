const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });
}

const contactForm = document.getElementById('contactForm');
if (contactForm) {
    let pendingSubmission = false;
    let formData = {};

    const showFieldError = (fieldId, message) => {
        const errorDiv = document.getElementById(`${fieldId}Error`);
        if (errorDiv) {
            errorDiv.textContent = message;
            errorDiv.classList.add('show');
        }
    };

    const hideFieldError = (fieldId) => {
        const errorDiv = document.getElementById(`${fieldId}Error`);
        if (errorDiv) {
            errorDiv.classList.remove('show');
        }
    };

    const hideAllErrors = () => {
        const fields = ['name', 'email', 'phone', 'location', 'age', 'service'];
        fields.forEach(field => hideFieldError(field));
    };

    const showMessage = (type, text) => {
        const formMessage = document.getElementById('formMessage');
        formMessage.className = `form-message ${type}`;
        formMessage.textContent = text;
        formMessage.style.display = 'block';
    };

    const showConfirmation = () => {
        const formMessage = document.getElementById('formMessage');
        formMessage.className = 'form-message warning';
        formMessage.innerHTML = `
            <div class="confirmation-box">
                <p>⚠️ هل أنت متأكد أنك لا تريد تزويدنا بتفاصيل إضافية عن حجزك؟</p>
                <p>ننصح بتعبئة حقل الرسالة لمساعدتنا في تلبية احتياجات كلبك بشكل أفضل.</p>
                <button class="confirm-btn" id="confirmSend">نعم، متأكد - أرسل الطلب</button>
                <button class="cancel-btn" id="cancelConfirm">لا، سأكتب التفاصيل</button>
            </div>
        `;
        formMessage.style.display = 'block';
        
        document.getElementById('confirmSend').addEventListener('click', function() {
            submitForm(formData, true);
        });
        
        document.getElementById('cancelConfirm').addEventListener('click', function() {
            formMessage.style.display = 'none';
            document.getElementById('message').focus();
        });
    };

    const submitForm = (data, confirmed = false) => {
        let successMessage = '';
        if (data.service.includes('مميزة')) {
            successMessage = '✅ تم استلام طلب الحزمة المميزة بنجاح! فريق Loving Homes في هونج كونج - الصين سيتواصل معك قريباً.';
        } else if (data.service.includes('كلاسيكية')) {
            successMessage = '✅ تم استلام طلب الحزمة الكلاسيكية بنجاح! فريق Loving Homes في هونج كونج - الصين سيتواصل معك قريباً.';
        } else if (data.service.includes('اليوم الواحد')) {
            successMessage = '✅ تم استلام طلب حزمة اليوم الواحد بنجاح! فريق Loving Homes في هونج كونج - الصين سيتواصل معك قريباً.';
        } else if (data.service.includes('مخصصة')) {
            successMessage = '✅ تم استلام طلب الحزمة المخصصة بنجاح! فريق Loving Homes في هونج كونج - الصين سيتواصل معك قريباً لمناقشة التفاصيل.';
        } else {
            successMessage = '✅ تم إرسال طلبك بنجاح! فريق Loving Homes في هونج كونج - الصين سيتواصل معك قريباً.';
        }

        showMessage('success', successMessage);
        contactForm.reset();
        pendingSubmission = false;
        formData = {};

        setTimeout(() => {
            document.getElementById('formMessage').style.display = 'none';
        }, 6000);
    };

    const phoneInput = document.getElementById('phone');
    if (phoneInput) {
        phoneInput.addEventListener('keypress', function(e) {
            const char = String.fromCharCode(e.which);
            if (!/[0-9+]/.test(char)) {
                e.preventDefault();
            }
            if (char === '+' && this.value.includes('+')) {
                e.preventDefault();
            }
        });
    }

    const ageInput = document.getElementById('age');
    if (ageInput) {
        ageInput.addEventListener('keypress', function(e) {
            if (!/[0-9]/.test(e.key)) {
                e.preventDefault();
            }
        });
    }

    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        hideAllErrors();
        
        const name = document.getElementById('name')?.value.trim();
        const email = document.getElementById('email')?.value.trim();
        const phone = document.getElementById('phone')?.value.trim();
        const location = document.getElementById('location')?.value.trim();
        const age = document.getElementById('age')?.value;
        const service = document.getElementById('service')?.value;
        const message = document.getElementById('message')?.value.trim();
        const formMessage = document.getElementById('formMessage');

        let hasError = false;

        if (!name) {
            showFieldError('name', 'الاسم مطلوب');
            hasError = true;
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!email) {
            showFieldError('email', 'البريد الإلكتروني مطلوب');
            hasError = true;
        } else if (!emailPattern.test(email)) {
            showFieldError('email', 'البريد الإلكتروني غير صحيح');
            hasError = true;
        }

        if (!phone) {
            showFieldError('phone', 'رقم الهاتف مطلوب');
            hasError = true;
        } else {
            const phonePattern = /^\+?[0-9]+$/;
            if (!phonePattern.test(phone)) {
                showFieldError('phone', 'رقم الهاتف يجب أن يحتوي على أرقام فقط، ويمكن أن يبدأ بـ +');
                hasError = true;
            }
        }

        if (!location) {
            showFieldError('location', 'مكان السكن مطلوب');
            hasError = true;
        }

        if (!age) {
            showFieldError('age', 'عمر الكلب مطلوب');
            hasError = true;
        } else if (isNaN(age) || age < 1 || age > 100) {
            showFieldError('age', 'عمر الكلب يجب أن يكون رقماً بين 1 و 100');
            hasError = true;
        }

        if (!service) {
            showFieldError('service', 'نوع الخدمة مطلوب');
            hasError = true;
        }

        if (hasError) {
            return;
        }

        if (service === 'حزمة مخصصة (إقامة طويلة)' && !message) {
            showMessage('error', '❌ للحزم المخصصة، يجب كتابة تفاصيل طلبك في حقل الرسالة.');
            return;
        }

        formData = { name, email, phone, location, age, service, message };

        if (!message && service !== 'حزمة مخصصة (إقامة طويلة)') {
            showConfirmation();
            return;
        }

        submitForm(formData);
    });

    const serviceSelect = document.getElementById('service');
    const messageField = document.getElementById('message');
    const formMessage = document.getElementById('formMessage');
    
    if (serviceSelect && messageField) {
        serviceSelect.addEventListener('change', function() {
            if (this.value === 'حزمة مخصصة (إقامة طويلة)') {
                messageField.placeholder = '⚠️ إجباري: اكتب تفاصيل الإقامة المطلوبة والمدة...';
                messageField.style.borderColor = 'var(--gold)';
                messageField.style.borderWidth = '2px';
                
                showMessage('info', '📝 للحزم المخصصة، يرجى كتابة تفاصيل الإقامة المطلوبة (المدة، الخدمات الإضافية، أي متطلبات خاصة)');
            } else {
                messageField.placeholder = 'اكتب أي تفاصيل إضافية عن طلبك (اختياري)';
                messageField.style.borderColor = '#e0d6c8';
                messageField.style.borderWidth = '1.5px';
                formMessage.style.display = 'none';
            }
        });
    }
}