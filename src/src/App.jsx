import React, { useState, useEffect } from 'react';
import { Calendar, Clock, MapPin, ExternalLink, X } from 'lucide-react';

// ပုံများ ပြောင်းလဲထည့်သွင်းရန် နေရာ
const PHOTOS = {
  mainPhoto1: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1000&q=85',
  bgPhoto2: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1200&q=85',
  memories8: [
    'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1100&q=85',
    'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1100&q=85',
    'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1100&q=85',
    'https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=1100&q=85',
    'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=1100&q=85',
    'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=1100&q=85',
    'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=1100&q=85',
    'https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=1100&q=85',
  ],
};

const GoldDivider = () => (
  <div className="flex items-center justify-center gap-3 my-4 mx-auto w-3/4 max-w-[340px]">
    <div className="flex-1 h-[1px] bg-gradient-to-r from-transparent via-[#c59b27] to-transparent" />
    <div className="w-2 h-2 bg-[#c59b27] rotate-45" />
    <div className="flex-1 h-[1px] bg-gradient-to-r from-transparent via-[#c59b27] to-transparent" />
  </div>
);

export default function App() {
  const [isOpened, setIsOpened] = useState(false);
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const [timeLeft, setTimeLeft] = useState({
    days: '00',
    hours: '00',
    mins: '00',
    secs: '00',
  });

  // Countdown to May 1, 2027 08:30 AM
  useEffect(() => {
    const weddingTarget = new Date('May 1, 2027 08:30:00').getTime();

    const updateTimer = () => {
      const now = new Date().getTime();
      const diff = weddingTarget - now;
      if (diff <= 0) return;

      const d = Math.floor(diff / (1000 * 60 * 60 * 24));
      const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const s = Math.floor((diff % (1000 * 60)) / 1000);

      setTimeLeft({
        days: String(d).padStart(2, '0'),
        hours: String(h).padStart(2, '0'),
        mins: String(m).padStart(2, '0'),
        secs: String(s).padStart(2, '0'),
      });
    };

    updateTimer();
    const timer = setInterval(updateTimer, 1000);
    return () => clearInterval(timer);
  }, []);

  // May 2027 Days (May 1, 2027 is Saturday -> 6 empty slots before 1)
  const mayDays = Array.from({ length: 31 }, (_, i) => i + 1);

  return (
    <div className="w-full max-w-[1140px] mx-auto bg-[#fffdf9] min-h-screen relative overflow-x-hidden shadow-sm">
      {/* 1. SCROLL COVER PAGE */}
      <div
        onClick={() => setIsOpened(true)}
        className={`fixed inset-0 w-screen h-screen z-50 flex flex-col justify-center items-center p-6 text-center border-8 border-double border-[#c59b27]/35 transition-all duration-700 cursor-pointer ${
          isOpened
            ? 'opacity-0 pointer-events-none scale-105'
            : 'opacity-100 scale-100'
        }`}
        style={{
          background: 'radial-gradient(circle at center, #ffffff 0%, #f7ebd2 100%)',
        }}
      >
        <div className="font-cinzel text-base sm:text-xl tracking-[2px] text-[#8e680e] font-semibold mb-1.5">
          Tap the scroll to view
        </div>
        <div className="font-padauk text-sm sm:text-lg text-[#665a4e] font-bold mb-9 animate-pulse-hint">
          စာလိပ်အားဖွင့်ရန်နှိပ်ပါ
        </div>

        {/* Golden Scroll Icon */}
        <div
          title="Open Invitation"
          className="flex items-center rotate-[15deg] hover:scale-105 transition-transform duration-300 drop-shadow-[0_14px_18px_rgba(156,118,21,0.28)]"
        >
          {[0, 1].map((stick) => (
            <div
              key={stick}
              className="w-[18px] h-[160px] sm:h-[190px] rounded-[5px] relative mx-[2px]"
              style={{
                background:
                  'linear-gradient(90deg, #b88c24 0%, #f8e8a6 45%, #a37817 100%)',
              }}
            >
              <div
                className="absolute -top-[15px] -left-[3px] w-[24px] h-[18px] rounded-t-full rounded-b-[25%]"
                style={{
                  background: 'radial-gradient(circle at 35% 35%, #f5c748, #8f620a)',
                }}
              />
              <div
                className="absolute -bottom-[15px] -left-[3px] w-[24px] h-[18px] rounded-b-full rounded-t-[25%]"
                style={{
                  background: 'radial-gradient(circle at 35% 35%, #f5c748, #8f620a)',
                }}
              />
            </div>
          ))}
        </div>
      </div>

      {/* MAIN INVITATION CONTENT */}
      <main
        className={`transition-all duration-1000 ease-out ${
          isOpened ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-9'
        }`}
      >
        {/* PAGE 1: YOU ARE CORDIALLY INVITED */}
        <section
          className="min-h-[75vh] px-5 py-16 flex flex-col justify-center items-center text-center border-b border-[#f3e4bc]"
          style={{
            background: 'radial-gradient(circle at top, #ffffff 0%, #faf1df 100%)',
          }}
        >
          <div className="font-cinzel text-xs sm:text-sm tracking-[4px] text-[#8e680e] font-semibold uppercase">
            Wedding Invitation
          </div>
          <GoldDivider />
          <h1 className="font-cinzel text-2xl sm:text-4xl tracking-[5px] text-[#2e261f] font-semibold leading-relaxed my-2">
            YOU ARE
            <br />
            CORDIALLY
            <br />
            INVITED
          </h1>
          <p className="font-padauk text-sm sm:text-lg text-[#8e680e] font-bold mt-2">
            မင်္ဂလာဧည့်ခံပွဲသို့ ကြွရောက်ချီးမြှင့်ပေးပါရန် ရိုသေလေးစားစွာ ဖိတ်ကြားအပ်ပါသည်
          </p>
          <GoldDivider />
        </section>

        {/* PAGE 2: TO THE WEDDING OF */}
        <section
          className="min-h-[82vh] px-5 py-16 flex flex-col justify-center items-center text-center border-b border-[#f3e4bc]"
          style={{
            background: 'linear-gradient(180deg, #fffdf9 0%, #f9efe0 100%)',
          }}
        >
          <div className="w-full max-w-[740px] border-[1.5px] border-[#c59b27]/55 bg-white/85 px-5 py-10 sm:px-11 sm:py-16 rounded-lg relative shadow-[0_12px_30px_rgba(156,118,21,0.08)]">
            <div className="absolute inset-[7px] border border-[#c59b27]/30 pointer-events-none" />
            <div className="font-cinzel text-xs sm:text-sm tracking-[4px] text-[#8e680e] font-semibold uppercase">
              To The Wedding Of
            </div>
            <GoldDivider />
            <div className="font-vibes text-4xl sm:text-6xl text-[#8e680e] leading-tight my-2">
              Nyein Pyae Wa
            </div>
            <div className="font-cormorant italic text-2xl sm:text-3xl text-[#c59b27] font-semibold my-1">
              &amp;
            </div>
            <div className="font-vibes text-4xl sm:text-6xl text-[#8e680e] leading-tight my-2">
              Thiri Gaday Naing
            </div>
            <GoldDivider />
          </div>
        </section>

        {/* PAGE 3: SAVE THE DATE & HEART CALENDAR */}
        <section
          className="min-h-[82vh] px-5 py-16 flex flex-col justify-center items-center text-center border-b border-[#f3e4bc]"
          style={{
            background: 'radial-gradient(circle at center, #ffffff 0%, #fbf4e6 100%)',
          }}
        >
          <div className="font-cinzel text-xs sm:text-sm tracking-[4px] text-[#8e680e] font-semibold uppercase">
            Save The Date
          </div>
          <div className="font-cinzel text-2xl sm:text-4xl font-bold tracking-[4px] text-[#2e261f] mt-3 mb-1.5">
            1 . 5 . 2027
          </div>
          <div className="font-padauk text-lg sm:text-2xl font-bold text-[#8e680e] mb-7">
            မြကေကေ၊ ပခုက္ကူ
          </div>

          <div className="w-full max-w-[440px] bg-white border-[1.5px] border-[#c59b27]/55 rounded-2xl p-6 shadow-[0_10px_26px_rgba(156,118,21,0.12)]">
            <div className="font-cinzel text-xl font-bold tracking-[3px] text-[#8e680e] mb-4">
              MAY 2027
            </div>
            <div className="grid grid-cols-7 gap-1.5 text-sm">
              {['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'].map((day) => (
                <div
                  key={day}
                  className="text-[11px] font-semibold text-[#8e680e] pb-2 border-b border-[#f0e3c6]"
                >
                  {day}
                </div>
              ))}

              {/* Empty cells before Saturday May 1 */}
              {Array.from({ length: 6 }).map((_, idx) => (
                <div key={`empty-${idx}`} />
              ))}

              {mayDays.map((day) =>
                day === 1 ? (
                  <div
                    key={day}
                    title="Wedding Day: May 1, 2027"
                    className="h-10 flex justify-center items-center relative font-bold text-[#9e1b32] z-10"
                  >
                    <span className="absolute text-4xl text-[#d4af37]/30 drop-shadow-[0_0_2px_#8e680e] -z-10 animate-heartbeat">
                      ♥
                    </span>
                    1
                  </div>
                ) : (
                  <div
                    key={day}
                    className="h-10 flex justify-center items-center text-[#2e261f]"
                  >
                    {day}
                  </div>
                )
              )}
            </div>
          </div>
        </section>

        {/* PAGE 4: MAIN PHOTO (PHOTO 1) & COUPLE BIO */}
        <section className="bg-[#fbf5e8] px-5 py-16 border-b border-[#f3e4bc]">
          <div className="max-w-[900px] mx-auto">
            {/* Main Photo 1 */}
            <div className="w-full max-w-[780px] mx-auto mb-9 rounded-2xl overflow-hidden border-[3px] border-white shadow-[0_12px_30px_rgba(156,118,21,0.18)]">
              <img
                src={PHOTOS.mainPhoto1}
                alt="Nyein Pyae Wa & Thiri Gaday Naing"
                className="w-full h-auto max-h-[620px] object-cover block"
              />
            </div>

            {/* Bio Details */}
            <div className="max-w-[820px] mx-auto bg-white border border-[#c59b27]/45 rounded-2xl px-5 py-8 sm:px-10 sm:py-11 font-padauk leading-[2.1] text-[15px] sm:text-[17px] text-[#362e26] text-center shadow-[0_8px_24px_rgba(156,118,21,0.08)]">
              <div>
                မကွေးတိုင်းဒေသကြီး၊ ကျွန်းညိုမြို့နယ်၊ ညောင်တုန်းမြို့၊ တောင်ပိုင်း (၁) ရပ်ကွက်၊
                <br />
                ပုပ္ပါးလမ်းနေ ဦးချစ်လူ + (ဒေါ်လှစိန်) တို့၏မြေး၊
                <br />
                ရွှေစိန်ကုန်းရွာနေ ဦးလှတင် + ဒေါ်ခင်ဦး တို့၏တူ၊
                <br />
                ကိုကျော်မျိုးနိုင် + မဖြူဖြူဝင်း၊ ညောင်တုန်းမြို့၊ ဗိုလ်ချုပ်လမ်းနေ
                <br />
                ကိုသန့်ဇင်၊ မနီလာဝင်း တို့၏ညီ/မောင်၊ ညောင်တုန်းမြို့၊ ဗိုလ်ချုပ်လမ်းနေ
                <div className="font-bold text-base sm:text-lg text-[#241d17] mt-2">
                  ဦးညွန့်လှ + ဒေါ်တင်ရီ တို့၏သားငယ်
                </div>
                <div className="font-cinzel text-xl sm:text-2xl font-bold text-[#8e680e] tracking-[1.5px] mt-1.5 mb-3">
                  Nyein Pyae Wa
                </div>
              </div>

              <div className="font-bold text-base text-[#8e680e] my-5">
                ✦ နှင့် ✦
              </div>

              <div>
                ရန်ကုန်တိုင်းဒေသကြီး၊ မြောက်ဥက္ကလာပမြို့နယ်၊ ရွှေပေါက်ကံမြို့သစ်နေ
                <br />
                ဦးမင်းထင် + ဒေါ်လွန်းငယ် တို့၏မြေး၊
                <br />
                ဒေါ်သန်းသန်းဌေး၊ ဒေါ်ခင်အေး၊ ဒေါ်လှလှသန်း တို့၏တူမ၊
                <br />
                ကိုစန်းခိုင်ထွေး + မမာဌေး၊ ကိုနေလင်းထွဋ် + မသက်မာမွန် တို့၏ညီမ၊
                <div className="font-bold text-base sm:text-lg text-[#241d17] mt-2">
                  ဦးပေါ်လှ + ဒေါ်ကြည်ဝင်း တို့၏သမီးငယ်
                </div>
                <div className="font-cinzel text-xl sm:text-2xl font-bold text-[#8e680e] tracking-[1.5px] mt-1.5 mb-3">
                  Thiri Gaday Naing
                </div>
              </div>

              <div
                className="mt-6 px-4 py-5 rounded-xl border-y border-[#c59b27]/45 text-[15px] sm:text-[17.5px] leading-[2.1]"
                style={{
                  background: 'linear-gradient(180deg, #fcf8ee 0%, #f8edd4 100%)',
                }}
              >
                တို့၏ ရွှေရောင်လွှမ်းသော <strong>“မင်္ဂလာဧည့်ခံပွဲ”</strong> အခမ်းအနားသို့
                <br />
                ကြွရောက်ချီးမြှင့်ပေးပါရန်
                <br />
                နှစ်ဖက်သောမိဘဆွေမျိုးများနှင့်
                <br />
                ကျွန်တော်၊ ကျွန်မတို့မှ ရိုသေလေးစားစွာဖြင့်
                <br />
                ဖိတ်ကြားအပ်ပါသည်။
              </div>
            </div>
          </div>
        </section>

        {/* PAGE 5: PHOTO 2 SOFT-BLUR BACKGROUND + SOMETHING SPECIAL */}
        <section className="min-h-[92vh] relative overflow-hidden px-5 py-16 flex justify-center items-center">
          {/* Soft Blurred Background Image */}
          <div
            className="absolute -inset-3 bg-cover bg-center blur-[3.5px] brightness-95 z-0"
            style={{ backgroundImage: `url('${PHOTOS.bgPhoto2}')` }}
          />

          <div className="relative z-10 w-full max-w-[680px] bg-[#fffcf5]/60 backdrop-blur-sm border-[1.5px] border-white/85 rounded-2xl px-5 py-9 sm:px-9 sm:py-12 shadow-[0_14px_36px_rgba(25,20,14,0.28)] text-center">
            <div className="font-cinzel text-xs sm:text-sm tracking-[4px] text-[#8e680e] font-semibold uppercase">
              You Are Invited To
            </div>
            <div className="font-cinzel text-lg sm:text-2xl tracking-[5px] text-[#2b2116] font-semibold mt-1.5">
              SOMETHING
            </div>
            <div className="font-vibes text-5xl sm:text-7xl text-[#6e4d03] drop-shadow-[0_1px_10px_rgba(255,255,255,0.95)] leading-none -mt-1 mb-4">
              Special
            </div>
            <GoldDivider />

            <div className="text-left max-w-[440px] mx-auto mt-6 flex flex-col gap-3.5">
              <div className="bg-white/80 border border-[#c59b27]/55 rounded-xl p-4 flex items-start gap-3.5 shadow-sm">
                <Calendar className="w-5 h-5 text-[#8e680e] shrink-0 mt-0.5" />
                <div>
                  <div className="font-cinzel text-[11px] font-bold tracking-[2px] text-[#8e680e] uppercase">
                    Date / ရက်စွဲ
                  </div>
                  <div className="text-[15px] font-bold text-[#221b15] mt-0.5">
                    1 . 5 . 2027
                  </div>
                </div>
              </div>

              <div className="bg-white/80 border border-[#c59b27]/55 rounded-xl p-4 flex items-start gap-3.5 shadow-sm">
                <Clock className="w-5 h-5 text-[#8e680e] shrink-0 mt-0.5" />
                <div>
                  <div className="font-cinzel text-[11px] font-bold tracking-[2px] text-[#8e680e] uppercase">
                    Time / အချိန်
                  </div>
                  <div className="text-[15px] font-bold text-[#221b15] mt-0.5">
                    8:30 - 11:30
                  </div>
                </div>
              </div>

              <div className="bg-white/80 border border-[#c59b27]/55 rounded-xl p-4 flex items-start gap-3.5 shadow-sm">
                <MapPin className="w-5 h-5 text-[#8e680e] shrink-0 mt-0.5" />
                <div>
                  <div className="font-cinzel text-[11px] font-bold tracking-[2px] text-[#8e680e] uppercase">
                    Venue / ခန်းမနေရာ
                  </div>
                  <div className="font-padauk text-[15px] font-bold text-[#221b15] mt-0.5">
                    မြကေကေ၊ ပခုက္ကူ (Mya Kay Kay, Pakokku)
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* PAGE 6: WE ARE FAMILY IN + COUNTDOWN */}
        <section
          className="text-white px-5 py-16 text-center"
          style={{
            background: 'linear-gradient(135deg, #2b231a 0%, #3d3224 100%)',
          }}
        >
          <div className="max-w-[900px] mx-auto">
            <div className="font-cinzel text-base sm:text-xl tracking-[4px] text-[#f3d786] font-semibold">
              WE ARE FAMILY IN
            </div>
            <div className="flex justify-center flex-wrap gap-3 mt-6">
              {[
                { label: 'DAYS', value: timeLeft.days },
                { label: 'HOURS', value: timeLeft.hours },
                { label: 'MINS', value: timeLeft.mins },
                { label: 'SECS', value: timeLeft.secs },
              ].map((item) => (
                <div
                  key={item.label}
                  className="bg-white/10 border border-[#d4af37]/50 rounded-xl py-4 px-3.5 min-w-[74px] sm:min-w-[108px]"
                >
                  <div className="font-cinzel text-2xl sm:text-4xl font-bold text-[#f6dc8e]">
                    {item.value}
                  </div>
                  <div className="text-[11px] tracking-[1.5px] text-[#e4dac9] mt-1">
                    {item.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PAGE 7: VENUE LOCATION GOOGLE MAP */}
        <section className="bg-[#fffdf9] px-5 py-16 text-center">
          <div className="max-w-[900px] mx-auto">
            <div className="font-cinzel text-xs sm:text-sm tracking-[4px] text-[#8e680e] font-semibold uppercase">
              Venue Location
            </div>
            <h2 className="font-padauk text-2xl sm:text-3xl font-bold text-[#2e261f] mt-1.5">
              မြကေကေ · ပခုက္ကူ
            </h2>
            <GoldDivider />

            <div className="w-full max-w-[820px] mx-auto mt-6 rounded-2xl overflow-hidden border-[1.5px] border-[#c59b27]/50 shadow-[0_10px_26px_rgba(0,0,0,0.08)] bg-white">
              <iframe
                title="Mya Kay Kay Pakokku Map"
                src="https://maps.google.com/maps?q=Pakokku&t=&z=14&ie=UTF8&iwloc=&output=embed"
                className="w-full h-[260px] sm:h-[380px] border-0 block"
                loading="lazy"
              />
              <a
                href="https://maps.app.goo.gl/fUkepctaUBQ5sPUi9"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 py-4 px-4 text-[#8e680e] font-bold text-sm tracking-wide border-t border-[#c59b27]/35 hover:opacity-90 transition-opacity"
                style={{
                  background: 'linear-gradient(135deg, #fdf8ec, #f7e8c3)',
                }}
              >
                <MapPin className="w-4 h-4" />
                <span>Open Google Map (မြကေကေ၊ ပခုက္ကူ)</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </section>

        {/* PAGE 8: OUR MEMORIES (8 PRE-WEDDING PHOTOS) */}
        <section className="bg-[#fbf5e8] px-4 sm:px-7 pt-14 pb-20 border-t border-[#f3e4bc] text-center">
          <div className="max-w-[900px] mx-auto">
            <h2 className="font-cinzel text-2xl sm:text-4xl font-bold tracking-[3px] text-[#8e680e]">
              OUR MEMORIES
            </h2>
            <GoldDivider />

            <div className="flex flex-col gap-5 w-full max-w-[820px] mx-auto mt-7">
              {PHOTOS.memories8.map((photoUrl, index) => (
                <div
                  key={index}
                  onClick={() => setSelectedPhoto(photoUrl)}
                  className="w-full rounded-2xl overflow-hidden border-[3px] border-white shadow-[0_10px_26px_rgba(156,118,21,0.16)] bg-[#f5ebd6] cursor-pointer group"
                >
                  <img
                    src={photoUrl}
                    alt={`Memory ${index + 1}`}
                    className="w-full h-auto max-h-[78vh] object-cover block transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* FULL-SCREEN PHOTO LIGHTBOX */}
      {selectedPhoto && (
        <div
          onClick={() => setSelectedPhoto(null)}
          className="fixed inset-0 bg-[#0f0d0a]/95 z-50 flex justify-center items-center p-5"
        >
          <button
            onClick={() => setSelectedPhoto(null)}
            aria-label="Close"
            className="absolute top-5 right-6 text-white hover:text-[#f3d786] cursor-pointer"
          >
            <X className="w-9 h-9" />
          </button>
          <img
            src={selectedPhoto}
            alt="Full View"
            className="max-w-full max-h-[88vh] border-2 border-[#c59b27] rounded-lg"
          />
        </div>
      )}
    </div>
  );
}
