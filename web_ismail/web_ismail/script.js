(function(){
  const $ = (sel, root=document) => root.querySelector(sel);

  // Mobile nav toggle
  const navToggle = $('#navToggle');
  const nav = $('#nav');
  if(navToggle && nav){
    navToggle.addEventListener('click', () => {
      const show = !nav.classList.contains('show');
      nav.classList.toggle('show', show);
      navToggle.setAttribute('aria-expanded', String(show));
    });
  }

  // Toast helper
  const toastEl = $('#toast');
  function toast(msg){
    if(!toastEl) return alert(msg);
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    setTimeout(()=> toastEl.classList.remove('show'), 1800);
  }

  // Booking form
  const bookingForm = $('#bookingForm');
  if (bookingForm){
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = $('#name').value.trim();
      const service = $('#service').value.trim();
      const date = $('#date').value;

      if(!name || !service || !date){
        toast('رجاءً أكمل جميع الحقول');
        return;
      }
      const booking = { name, service, date };
      localStorage.setItem('booking', JSON.stringify(booking));
      toast('تم الحجز بنجاح');
      setTimeout(()=> window.location.href = 'visit.html', 700);
    });
  }

  // Visit details
  const visitSection = $('#visitDetails');
  if (visitSection){
    const booking = JSON.parse(localStorage.getItem('booking') || 'null');
    if (booking){
      visitSection.innerHTML = `
        <div class="flex between align-center">
          <div>
            <h2 style="margin:0 0 6px">تفاصيل الحجز</h2>
            <p style="margin:0;color:#5c6b80">يمكنك تعديل أو إلغاء الحجز بسهولة</p>
          </div>
        </div>
        <hr style="border:0;border-top:1px solid #eef2f7;margin:12px 0" />
        <div class="grid" style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
          <div class="card" style="padding:12px">
            <h3 style="margin:0 0 6px">الاسم</h3>
            <p style="margin:0;color:#5c6b80">${booking.name}</p>
          </div>
          <div class="card" style="padding:12px">
            <h3 style="margin:0 0 6px">الخدمة</h3>
            <p style="margin:0;color:#5c6b80">${booking.service}</p>
          </div>
          <div class="card" style="padding:12px">
            <h3 style="margin:0 0 6px">التاريخ</h3>
            <p style="margin:0;color:#5c6b80">${booking.date}</p>
          </div>
        </div>
      `;
    }else{
      visitSection.innerHTML = `<p>لا توجد بيانات حجز بعد، يمكنك <a href="booking.html">إنشاء حجز جديد</a>.</p>`;
    }

    const cancelBtn = $('#cancelBooking');
    if(cancelBtn){
      cancelBtn.addEventListener('click', () => {
        localStorage.removeItem('booking');
        toast('تم إلغاء الحجز');
        setTimeout(()=> location.reload(), 600);
      });
    }
  }

  // Record form
  const recordForm = $('#recordForm');
  if (recordForm){
    recordForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = $('#recordName').value.trim();
      const desc = $('#description').value.trim();
      if(!name || !desc){
        toast('رجاءً أكمل الحقول المطلوبة');
        return;
      }
      toast('تم تسجيل الحالة بنجاح');
      recordForm.reset();
    });
  }

  // Contact form
  const contactForm = $('#contactForm');
  if (contactForm){
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = $('#contactName').value.trim();
      const email = $('#email').value.trim();
      const msg = $('#message').value.trim();
      if(!name || !email || !msg){
        toast('رجاءً أكمل جميع الحقول');
        return;
      }
      toast('تم إرسال رسالتك، سنرد عليك قريباً');
      contactForm.reset();
    });
  }
})();
