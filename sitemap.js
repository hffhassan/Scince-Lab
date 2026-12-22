(()=>{const old=document.querySelector("footer");if(!old)return;old.innerHTML=`
<div class="fi"><nav class="site-map" aria-label="Site map">
<section><h3><span class="lang-ar">الرئيسية والتحديثات</span><span class="lang-en">Home &amp; updates</span></h3><a href="/"><span class="lang-ar">الرئيسية</span><span class="lang-en">Home</span></a><a href="/versions"><span class="lang-ar">الإصدار الحالي</span><span class="lang-en">Current version</span></a><a href="/archive"><span class="lang-ar">الإصدارات السابقة</span><span class="lang-en">Previous releases</span></a><a href="/changelog"><span class="lang-ar">سجل التحديثات</span><span class="lang-en">Changelog</span></a><a href="/roadmap"><span class="lang-ar">خطة التطوير</span><span class="lang-en">Roadmap</span></a></section>
<section><h3><span class="lang-ar">التحميل والتثبيت</span><span class="lang-en">Downloads &amp; installation</span></h3><a href="/downloads"><span class="lang-ar">مركز التحميل</span><span class="lang-en">Download center</span></a><a href="/windowssetup"><span class="lang-ar">مثبّت Windows</span><span class="lang-en">Windows installer</span></a><a href="/windowsportable"><span class="lang-ar">نسخة Windows المحمولة</span><span class="lang-en">Windows portable</span></a><a href="/androidapk"><span class="lang-ar">تطبيق Android</span><span class="lang-en">Android app</span></a><a href="/installwindows"><span class="lang-ar">تثبيت Windows</span><span class="lang-en">Install on Windows</span></a><a href="/installandroid"><span class="lang-ar">تثبيت Android</span><span class="lang-en">Install on Android</span></a><a href="/uninstallguide"><span class="lang-ar">إلغاء التثبيت</span><span class="lang-en">Uninstall guide</span></a><a href="/requirements"><span class="lang-ar">متطلبات التشغيل</span><span class="lang-en">System requirements</span></a></section>
<section><h3><span class="lang-ar">المساعدة والأمان</span><span class="lang-en">Help &amp; security</span></h3><a href="/faq"><span class="lang-ar">الأسئلة الشائعة</span><span class="lang-en">FAQ</span></a><a href="/troubleshooting"><span class="lang-ar">حل المشاكل</span><span class="lang-en">Troubleshooting</span></a><a href="/security"><span class="lang-ar">الأمان والتحقق</span><span class="lang-en">Security &amp; verification</span></a><a href="/portableguide"><span class="lang-ar">دليل النسخة المحمولة</span><span class="lang-en">Portable edition guide</span></a><a href="/settings"><span class="lang-ar">إعدادات الموقع</span><span class="lang-en">Site settings</span></a></section>
<section><h3><span class="lang-ar">المعرفة ومعلومات الموقع</span><span class="lang-en">Knowledge &amp; information</span></h3><a href="/science-library"><span class="lang-ar">المكتبة العلمية</span><span class="lang-en">Science library</span></a><a href="/developer"><span class="lang-ar">عن المشروع والمطور</span><span class="lang-en">About &amp; developer</span></a><a href="/privacy"><span class="lang-ar">سياسة الخصوصية</span><span class="lang-en">Privacy policy</span></a><a href="/terms"><span class="lang-ar">شروط الاستخدام</span><span class="lang-en">Terms of use</span></a></section>
</nav><div class="site-map-copy"><span class="lang-ar">جميع الحقوق محفوظة لمختبر دريد التفاعلي</span><span class="lang-en">All rights reserved to Duraid Interactive Lab</span> | ScienceLab © 2026</div></div>`;
// Ensure the Science Library is a first-class top-level destination on every site page.
const menu=document.querySelector("header .m");
if(menu&&!menu.querySelector('a[href="/science-library"]')){
  const item=document.createElement("li");
  const link=document.createElement("a");
  link.href="/science-library";
  link.innerHTML='<span class="lang-ar">المكتبة العلمية</span><span class="lang-en">Science Library</span>';
  item.appendChild(link);
  const settings=menu.querySelector('a[href="/settings"]')?.parentElement;
  if(settings) menu.insertBefore(item,settings); else menu.appendChild(item);
}
// Pages with a compact/standalone header still expose the Science Library.
const notFoundHeader=document.querySelector(".nf-head .nf-head-inner");
if(notFoundHeader&&!notFoundHeader.querySelector('a[href="/science-library"]')){
  const link=document.createElement("a");link.href="/science-library";
  link.className="bb";
  link.innerHTML='<span class="lang-ar">المكتبة العلمية</span><span class="lang-en">Science Library</span>';
  notFoundHeader.appendChild(link);
}
const style=document.createElement("style");style.textContent=`.site-map{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:24px;text-align:start;padding:12px 0 24px}.site-map section{display:flex;flex-direction:column;align-items:flex-start;gap:9px;min-width:0}.site-map h3{font-size:1rem;margin:0 0 5px;color:inherit}.site-map a{color:inherit;text-decoration:none;opacity:.82;transition:opacity .2s,transform .2s}.site-map a:hover{opacity:1;transform:translateX(3px);text-decoration:underline}.site-map-copy{border-top:1px solid currentColor;padding-top:18px;text-align:center;opacity:.8;font-size:.9rem}@media(max-width:520px){.site-map{grid-template-columns:repeat(2,minmax(0,1fr));gap:20px 14px}.site-map h3{font-size:.92rem}.site-map a{font-size:.88rem}}`;document.head.appendChild(style);
})();