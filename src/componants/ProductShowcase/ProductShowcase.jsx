
import React from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import './ProductsShowcase.css';
import p1 from "./images3/Antique-Style-Carbon-Steel-Wooden-Door-Sliding-Barn-Door-Hardware-Kit.webp"
import p2 from "./images3/Completestainless-Steel-Handle-Furniture-Hardware-Door-Acccessories-Home-Door-Hardware-Solution-with-Lock-Handle-and-Cabinet-Pull-Handle.webp"
import p3 from "./images3/Factory-Manufacturer-Sliding-Barn-Door-Hardware.webp"
import p4 from "./images3/Modern-Wholesale-Guangdong-Building-Pull-Handle-Patch-Fitting-Floor-Spring-Tempered-Glass-Clip-Clamp-Sliding-Shower-Hinge-Door-Bathroom-Accessories-Hardware.webp"
import p5 from "./images3/Sliding-Door-Hardware-Barn-Door-Hardware.webp"
import p6 from "./images3/UL-Listed-ANSI-Fire-Rated-Bhma-Door-Fitting-Stainless-Steel-Hinge-Closer-Security-Handle-Lock-Set-Knob-Commercial-Construction-Architectural-Building-Hardware.webp"
import p7 from "./images3/Commercial-Slushy-Machine-with-3lx2-Double-Bowls-Slush-Drink-Maker.avif"
import { GiTrophyCup } from "react-icons/gi";
import { MdHardware } from "react-icons/md";
import { MdOutlineSkipPrevious } from "react-icons/md";
import { MdOutlineSkipNext } from "react-icons/md";
import p8 from "./images3/Dzd-Srandard-Durable-Rubber-Seal-O-Ring-as-222-37-69-3-53-as-568-Oil-Seal-Wide-Applications.avif"
import p9 from "./images3/Commerical-Multifunction-Cookie-Machine-Cookie-Maker.avif"
import p10 from "./images3/Industrial-Horizontal-Bread-Dough-Mixer-Machine-Commercial-Pizza-Dough-Maker-Flour-Mixer.avif"
import p11 from "./images3/Customized-Soda-Cracker-Biscuit-Production-Line-with-Biscuit-Processing-Machine-Cookie-Making-Machine.avif"
import p12 from "./images3/New-Design-Corn-Flour-Roller-Mill-Maize-Milling-Machine-for-Maize-Meal.avif"
import p13 from "./images3/Three-Phase-Oil-Disc-Separator-for-Effective-Water-Separation-Equipment.avif"
import p14 from "./images3/Gusu-High-Efficiency-Chocolate-Making-Machine-with-CE.avif"
import p15 from "./images3/Vacuum-Concentrator-with-Scraper-Agitator-for-Viscous-Product.avif"
import p16 from "./images3/Advanced-Split-Type-Full-Auto-CIP-Cleaning-System-for-Industrial-Use.avif"



const ProductShowcase = () => {
  const [emblaRankRef, emblaRankApi] = useEmblaCarousel({ loop: true, align: 'center' });
  const [emblaSampleRef, emblaSampleApi] = useEmblaCarousel({ loop: true });
  const [emblaNewRef] = useEmblaCarousel({ loop: true, align: 'center' });
  const [emblaRetailRef] = useEmblaCarousel({ loop: true, align: 'center' });

  const scrollPrev = (api) => api?.scrollPrev();
  const scrollNext = (api) => api?.scrollNext();

  return (
    <section className="product-showcase">
        <div className='first'><p>Explore profitable opportunities</p></div>
      <div className="ps-container">

        {/* LEFT */}
        <div className="ps-left">
          <div className="ps-header">
            <h3><GiTrophyCup />Top rankings</h3>
            <a href="https://www.made-in-china.com/best-sale/products-list.html?pv_id=1jbpr251r5f6&faw_id=1jbps2b07f2b&bv_id=1jbps2b0ab0e" className="ps-viewmore">View more .... </a>
          </div>
          <div className="ps-tag"> <MdHardware /> Home Hardware</div>

          <div className="embla" ref={emblaRankRef}>
            <div className="embla__container ranking-container">
              {[
                { rank: 1, img: p1 },
                { rank: 2, img: p2 },
                { rank: 3, img: p3 },
                { rank: 4, img: p4},
                { rank: 5, img: p5 },
                { rank: 6, img: p6 },
              ].map((item, i) => (
                <div className="embla__slide rank-slide" key={i}>
                  <div className="rank-card">
                    <div className={`rank-badge rank-${item.rank}`}>{item.rank}</div>
                    {(item.rank === 1 || item.rank === 2) && <div className="rank-brand">SVEGA</div>}
                    <img src={item.img} alt={`Rank ${item.rank}`} />
                  </div>
                </div>
              ))}
            </div>
            <button className="embla__prev rank-prev" onClick={() => scrollPrev(emblaRankApi)}><MdOutlineSkipPrevious /></button>
            <button className="embla__next rank-next" onClick={() => scrollNext(emblaRankApi)}><MdOutlineSkipNext /></button>
          </div>
        </div>

        {/* RIGHT */}
        <div className="ps-right">

         
          <div className="ps-block">
            <div className="ps-header">
              <h3>Samples available</h3>
            </div>

            <div className="embla" ref={emblaSampleRef}>
              <div className="embla__container">
                {[
                  { img: p8, price: "US$1.04" },
                  { img: p9, price: "US$60,000.00", brand: "SINOBAKE" },
                  { img:p10, price: "US$25,000.00" },
                  { img: p11, price: "US$100,000.00" },
                  { img: p12, price: "US$200000.99" },
                ].map((item, i) => (
                  <div className="embla__slide sample-slide" key={i}>
                    <div className="sample-card">
                      <img src={item.img} alt="" />
                      {item.brand && <span className="sample-brand">{item.brand}</span>}
                      <div className="sample-price">{item.price}</div>
                    </div>
                  </div>
                ))}
              </div>
              <button className="embla__prev sample-prev" onClick={() => scrollPrev(emblaSampleApi)}><MdOutlineSkipPrevious /></button>
              <button className="embla__next sample-next" onClick={() => scrollNext(emblaSampleApi)}><MdOutlineSkipNext /></button>
            </div>
          </div>

          {/* Bottom  */}
          <div className="ps-bottom-row">

            <div className="ps-block">
              <div className="ps-header">
                <h3>New arrivals</h3>
              </div>
              <div className="embla" ref={emblaNewRef}>
                <div className="embla__container small-container">
                  {[p7].map((url, i) => (
                    <div className="embla__slide small-slide" key={i}>
                      <img src={url} alt="" />
                    </div>
                  ))}
                </div>
                
              </div>
            </div>

            <div className="ps-block">
              <div className="ps-header">
                <h3>Retail & wholesale</h3>
              </div>
              <div className="embla" ref={emblaRetailRef}>
                <div className="embla__container small-container">
                  {[p13, p14, p15, p16].map((url, i) => (
                    <div className="embla__slide small-slide" key={i}>
                      <img src={url} alt="" />
                    </div>
                  ))}
                </div>
                <button className="embla__prev" onClick={() => scrollPrev(emblaRetailRef)}><MdOutlineSkipPrevious /></button>
                <button className="embla__next" onClick={() => scrollNext(emblaRetailRef)}><MdOutlineSkipNext /></button>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductShowcase;