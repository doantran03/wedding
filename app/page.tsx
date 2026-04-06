import { client } from "@/sanity/lib/client";
import { WEDDING_QUERY } from "@/sanity/lib/queries";
import Image from "next/image";

export default async function Home() {
  const weddingData = await client.fetch(WEDDING_QUERY);

  console.log("Wedding Data:", weddingData);

  const getFirstName = (fullName: string) => {
    if (!fullName) return "";
    const names = fullName.trim().split(" ");
    return names[names.length - 1];
  };

  return (
    <>
      {/* preloader area start */}
      {/* <div className="preloader">
          <div className="hart-wrap">
              <div className="heart"></div>
          </div>
      </div> */}
      {/* prealoader area end */}

      {/* header-area start */}
      <header className="sticky-header">
          <div className="header-area header-area-3">
              <div className="container">
                  <div className="row">
                      <div className="col-lg-3 col-md-11 col-sm-11 col-10">
                          <div className="logo">
                              <h1><a href="index.html">{getFirstName(weddingData?.groom_bride?.bride_name)}<span><i className="fa fa-heart" aria-hidden="true"></i></span>{getFirstName(weddingData?.groom_bride?.groom_name)}</a></h1>
                          </div>
                      </div>
                      <div className="col-lg-9 d-none d-lg-block">
                          <div className="main-menu">
                              <nav id="nav_mobile_menu">
                                  <ul className="">
                                      <li><a href="#cuple">Cuple</a></li>
                                      <li><a href="#story">Story</a></li>
                                      <li><a href="#people">People</a></li>
                                      <li><a href="#event">Event</a></li>
                                      <li><a href="#gallery">Gallery</a></li>
                                      <li><a href="#Contact">Rsvp</a></li>
                                  </ul>
                              </nav>
                          </div>
                      </div>
                      <div className="col-12 d-block d-lg-none">
                          <div id="mobile_menu"></div>
                      </div>
                  </div>
              </div>
          </div>
      </header>
      {/* header-area end */}
      
      {/* slider-area start */}
      <div className="slider-area slider-style-2 slider-two parallax">
          <div className="swiper-container">
              <div className="swiper-wrapper">
                  {weddingData?.slides?.images?.map((imageUrl : string, index : number) => (
                      <div 
                          key={index} 
                          className={`single-slider swiper-slide slider-${index}`}
                          style={{ 
                              backgroundImage: `url(${imageUrl})`,
                              backgroundSize: 'cover',
                              backgroundPosition: 'center' 
                          }}
                      >
                          <div className="container">
                              <div className="slider-content sd-default-content">
                                  <div className="col-lg-12">
                                    <span>WE’RE GETTING MARRIED</span>
                                    <h4>Save Our Date</h4>
                                    <p>25 December 2017</p>
                                  </div>
                              </div>
                          </div>
                      </div>
                  ))}
              </div>
              
              {/* Navigation Buttons */}
              <div className="swiper-button-next">
                  <i className="fa fa-angle-right"></i>
              </div>
              <div className="swiper-button-prev">
                  <i className="fa fa-angle-left"></i>
              </div>
          </div>
      </div>
      {/* slider-area end */}

      {/* start count-down-section */}
      <div className="count-down-area">
          <section className="count-down-section section-padding parallax" data-speed="7">
              <div className="container">
                  <div className="count-down-item count-down-item2">
                      <div className="row">
                          <div className="col-12 col-md-4 section-area">
                              <div className="section-sub"></div>
                              <h2 className="big"><span>We Are Waiting For.....</span> The Big Day</h2>
                          </div>
                          <div className="col-12 col-md-8 clock-area">
                              <div className="count-down-clock">
                                  <div id="clock">
                                  </div>
                              </div>
                          </div>
                      </div>
                  </div>
                  {/* end row */}
              </div>
              {/* end container */}
          </section>
      </div>
      {/* end count-down-section */}

      {/* couple-area start */}
      <div id="couple" className="couple-area pt--100 pb--80">
        <div className="container">
          <div className="row">
            <div className="col-12">
              <div className="section-title text-center">
                <h2>Happy Couple</h2>
              </div>
            </div>
          </div>
          <div className="couple-item">
            <div className="row">
              
              {/* Bride */}
              <div className="col-lg-5 col-md-12 col-sm-12 couple-single">
                <div className="couple-img" style={{ position: 'relative' }}>
                  <Image 
                    src={weddingData?.groom_bride?.bride_image || "/assets/img/couple/5.jpg"} 
                    alt={weddingData?.groom_bride?.bride_name || "Bride"} 
                    width={100} 
                    height={100} 
                    layout="responsive"
                    className="img-fluid"
                    style={{ objectFit: 'cover', objectPosition: 'top' }}
                  />
                </div>
                <div className="couple-content mt--30">
                  <h4>{weddingData?.groom_bride?.bride_name?.toUpperCase()}</h4>
                  <span className="pt-2"><i>{weddingData.groom_bride.bride_position}</i></span>
                  <p>{weddingData?.groom_bride?.bride_bio}</p>
                </div>
                <div className="social-icon">
                  <ul className="d-flex">
                    {weddingData?.groom_bride?.bride_facebook && (
                      <li><a href={weddingData.groom_bride.bride_facebook} target="_blank"><i className="fa fa-facebook"></i></a></li>
                    )}
                    {weddingData?.groom_bride?.bride_instagram && (
                      <li><a href={weddingData.groom_bride.bride_instagram} target="_blank"><i className="fa fa-instagram"></i></a></li>
                    )}
                  </ul>
                </div>
              </div>

              <div className="col-lg-2 couple-single text-center">
                <div className="couple-shape">
                  <Image 
                    src="/assets/img/couple/2.png" 
                    alt="shape" 
                    width={150} 
                    height={150}
                  />
                </div>
              </div>

              {/* Groom */}
              <div className="col-lg-5 col-md-12 col-sm-12 couple-single md-0">
                <div className="couple-img" style={{ position: 'relative' }}>
                  <Image 
                    src={weddingData?.groom_bride?.groom_image || "/assets/img/couple/6.jpg"} 
                    alt={weddingData?.groom_bride?.groom_name || "Groom"} 
                    width={100} 
                    height={100} 
                    layout="responsive"
                    className="img-fluid"
                    style={{ objectFit: 'cover', objectPosition: 'top' }}
                  />
                </div>
                <div className="couple-content mt--30">
                  <h4>{weddingData?.groom_bride?.groom_name?.toUpperCase()}</h4>
                  <span className="pt-2"><i>{weddingData.groom_bride.groom_position}</i></span>
                  <p>{weddingData?.groom_bride?.groom_bio}</p>
                </div>
                <div className="social-icon">
                  <ul className="d-flex">
                    {weddingData?.groom_bride?.groom_facebook && (
                      <li><a href={weddingData.groom_bride.groom_facebook} target="_blank"><i className="fa fa-facebook"></i></a></li>
                    )}
                    {weddingData?.groom_bride?.groom_instagram && (
                      <li><a href={weddingData.groom_bride.groom_instagram} target="_blank"><i className="fa fa-instagram"></i></a></li>
                    )}
                  </ul>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
      {/* couple-area end */}

      {/* welcome area start */}
      <div className="welcome-area">
          <div className="container">
              <div className="row">
                  <div className="col-lg-12">
                      <div className="welcome-content">
                          <h2>Welcome to our big day</h2>
                          <p>It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or less normal distribution of letters</p>
                          <div className="btn"><a href="#Contact">RSVP</a></div>
                          <div className="btn"><a className="popup-gmaps" href="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d25211.21212385712!2d144.95275648773628!3d-37.82748510398018!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6ad642af0f11fd81%3A0x5045675218ce7e0!2zTWVsYm91cm5lIFZJQyAzMDA0LCDgpoXgprjgp43gpp_gp43gprDgp4fgprLgpr_gpq_gprzgpr4!5e0!3m2!1sbn!2sbd!4v1503742051881">Location</a></div>
                      </div>
                  </div>
              </div>
          </div>
      </div>
      {/* welcome area end*/}

      {/* story area start */}
      <div id="story" className="story-area ptb--100">
        <div className="container">
          <div className="col-l2">
            <div className="section-title text-center">
              <h2>Our Story</h2>
            </div>
          </div>
          <div className="row">
            <div className="col-md-12">
              <div className="story clearfix">
                <div className="story-top"></div>
                <div className="content-wrapper">
                  
                  {weddingData?.love_story?.stories?.map((item: { image: string; title: string; date: string; description: string }, index: number) => (
                    <div className="item" key={index}>
                      <div className="story-icon">
                        <span className="flaticon-birds-in-love"></span>
                      </div>
                      <div className="story-content">
                        <div className="image-wrap">
                          <div className="single-image">
                            <div style={{ position: 'relative', width: '100%', height: '300px' }}>
                              {item.image && (
                                <Image 
                                  src={item.image} 
                                  alt={item.title || "Story image"}
                                  fill
                                  style={{ objectFit: 'cover' }}
                                />
                              )}
                            </div>
                          </div>
                        </div>
                        <h2>{item.title}</h2>
                        <span className="date">
                          {item.date ? new Date(item.date).toLocaleDateString('en-US', {
                            day: 'numeric',
                            month: 'long',
                            year: 'numeric'
                          }) : ''}
                        </span>
                        <p>{item.description}</p>
                      </div>
                    </div>
                  ))}

                </div>
                <div className="story-bottom"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* story area end */}

      {/* person-area start */}
      <div id="people" className="person-area person-area2 pt--100 pb--70">
        <div className="container">
          <div className="col-l2">
            <div className="section-title text-center">
              <h2>Important Persons</h2>
            </div>
          </div>
          <div className="person-area-menu">
            <div className="person-btn">
              <ul className="nav nav-tabs d-flex">
                <li className="active active-2"><a data-toggle="tab" href="#Groomsman">Groomsman</a></li>
                <li><a data-toggle="tab" href="#menu1">Bridemaids</a></li>
              </ul>
            </div>
            <div className="tab-content">
              <div id="Groomsman" className="tab-pane fade show active">
                <div className="Groomsman-wrap">
                  <div className="row">
                    {weddingData?.attendants?.groomsmen?.map((person : { avatar: string; full_name: string; bio: string; facebook: string; twitter: string; instagram: string }, index : number) => (
                      <div className="col-lg-4 col-md-6 col-sm-6" key={index}>
                        <div className="person-wrap">
                          <div className="person-img">
                            <div style={{ position: 'relative', width: '100%', height: '350px' }}>
                              <Image 
                                src={person.avatar || "/assets/img/person/default.jpg"} 
                                alt={person.full_name}
                                fill
                                style={{ objectFit: 'cover' }}
                              />
                            </div>
                            <div className="social-list">
                              <ul>
                                {person.facebook && <li><a href={person.facebook} target="_blank"><i className="fa fa-facebook-f"></i></a></li>}
                                {person.twitter && <li><a href={person.twitter} target="_blank"><i className="fa fa-twitter"></i></a></li>}
                                {person.instagram && <li><a href={person.instagram} target="_blank"><i className="fa fa-instagram"></i></a></li>}
                              </ul>
                            </div>
                          </div>
                          <div className="person-content">
                            <h3>{person.full_name}</h3>
                            <span>{person.bio}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div id="menu1" className="tab-pane fade">
                <div className="Ceremony-wrap">
                  <div className="row">
                    {weddingData?.attendants?.bridesmaids?.map((person : { avatar: string; full_name: string; bio: string; facebook: string; twitter: string; instagram: string }, index : number) => (
                      <div className="col-lg-4 col-md-6 col-sm-6" key={index}>
                        <div className="person-wrap">
                          <div className="person-img">
                            <div style={{ position: 'relative', width: '100%', height: '350px' }}>
                              <Image 
                                src={person.avatar || "/assets/img/person/default.jpg"} 
                                alt={person.full_name}
                                fill
                                style={{ objectFit: 'cover' }}
                              />
                            </div>
                            <div className="social-list">
                              <ul>
                                {person.facebook && <li><a href={person.facebook} target="_blank"><i className="fa fa-facebook-f"></i></a></li>}
                                {person.twitter && <li><a href={person.twitter} target="_blank"><i className="fa fa-twitter"></i></a></li>}
                                {person.instagram && <li><a href={person.instagram} target="_blank"><i className="fa fa-instagram"></i></a></li>}
                              </ul>
                            </div>
                          </div>
                          <div className="person-content">
                            <h3>{person.full_name}</h3>
                            <span>{person.bio}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* person-area end */}

      {/* service-area start */}
      <div id="event" className="service-area service-area2 ptb--100">
        <div className="container">
          <div className="col-l2">
            <div className="section-title text-center">
              <h2>When & Where</h2>
            </div>
          </div>
          <div className="service-area-menu">
            {weddingData?.wedding_events?.events?.map((event : { image: string; date: string; title: string; address: string; description: string; map_url: string }, index : number) => {
              const isEven = index % 2 === 0;

              return (
                <div className="Ceremony-wrap" key={index}>
                  <div className="row">
                    {isEven ? (
                      <>
                        <div className="col-lg-5">
                          <div className="ceromony-img">
                            <div style={{ position: 'relative', width: '100%', height: '350px' }}>
                              <Image
                                src={event.image || "/assets/img/service/default.jpg"}
                                alt={event.title}
                                fill
                                style={{ objectFit: 'cover' }}
                              />
                            </div>
                          </div>
                        </div>
                        <div className="col-lg-7">
                          <div className="ceromony-content">
                            <h3>{event.title}</h3>
                            <span>{event.date ? new Date(event.date).toLocaleString('en-US') : ''}</span>
                            <span>{event.address}</span>
                            <p>{event.description}</p>
                            {event.map_url && (
                              <a className="popup-gmaps" href={event.map_url} target="_blank" rel="noopener noreferrer">
                                Xem vị trí bản đồ
                              </a>
                            )}
                          </div>
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="col-lg-7">
                          <div className="ceromony-content ceromony-content2">
                            <h3>{event.title}</h3>
                            <span>{event.date ? new Date(event.date).toLocaleString('en-US') : ''}</span>
                            <span>{event.address}</span>
                            <p>{event.description}</p>
                            {event.map_url && (
                              <a className="popup-gmaps" href={event.map_url} target="_blank" rel="noopener noreferrer">
                                Xem vị trí bản đồ
                              </a>
                            )}
                          </div>
                        </div>
                        <div className="col-lg-5">
                          <div className="ceromony-img">
                            <div style={{ position: 'relative', width: '100%', height: '350px' }}>
                              <Image
                                src={event.image || "/assets/img/service/default.jpg"}
                                alt={event.title}
                                fill
                                style={{ objectFit: 'cover' }}
                              />
                            </div>
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      {/* service-area end */}

      {/* gallery area start */}
      <div id="gallery" className="gallery-area pt--100 pb--70">
        <div className="container">
          <div className="row">
            <div className="col-12">
              <div className="section-title text-center">
                <h2>Our Gallery</h2>
              </div>
            </div>
            <div className="col-12">
              <div className="gallery-menu text-center">
                <button className="active" data-filter="*">All</button>
                <button data-filter=".Pre-Wedding">Pre Wedding</button>
                <button data-filter=".Enagagement">Enagagement</button>
                <button data-filter=".Parties">Parties</button>
              </div>
            </div>
          </div>
          
          <div className="row grid">
            {[
              { src: "1.jpg", category: "Pre-Wedding" },
              { src: "4.jpg", category: "Enagagement" },
              { src: "2.jpg", category: "Pre-Wedding" },
              { src: "3.jpg", category: "Parties" },
              { src: "5.jpg", category: "Enagagement Parties" },
              { src: "6.jpg", category: "Enagagement Parties" },
            ].map((item, index) => (
              <div 
                key={index} 
                className={`col-lg-4 col-md-6 col-sm-6 col-12 grid-item ${item.category}`}
              >
                <div className="gallery-single">
                  {/* Giữ nguyên class expand-img cho các thư viện lightbox nếu bạn có dùng */}
                  <a href={`/assets/img/gallery/${item.src}`} className="expand-img">
                    <div style={{ position: 'relative', width: '100%', height: '250px' }}>
                      <Image
                        src={`/assets/img/gallery/${item.src}`}
                        alt={`Gallery image ${index + 1}`}
                        fill
                        style={{ objectFit: 'cover' }}
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      />
                    </div>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* gallery area end */}

      {/* guest-area start */}
      <div id="Contact" className="guest-area">
          <div className="container">
              <div className="row">
                  <div className="col-lg-8 offset-lg-2">
                      <div className="guest-wrap">
                          <div className="col-12">
                              <div className="section-title section-title4 text-center">
                                  <h2>Be Our Guest</h2>
                                  <p>Please reserve before December 15th, 2018.</p>
                              </div>
                          </div>
                          <div className="contact-form form-style">
                              <form id="rsvp-form" action="mail.php" className="validate-rsvp-form" method="post">
                                  <div className="row">
                                      <div className="col-12 col-sm-6">
                                          <input type="text" placeholder="Your Name*" id="fname" name="name" />
                                      </div>
                                      <div className="col-12  col-sm-6">
                                          <input type="text" placeholder="Your Email*" id="email" name="email" />
                                      </div>
                                      <div className="col col-sm-6">
                                          <select className="form-control" name="guest" defaultValue="Number Of Guest*">
                                              <option disabled value="Number Of Guest*">Number Of Guest*</option>
                                              <option>1</option>
                                              <option>2</option>
                                              <option>3</option>
                                              <option>4</option>
                                          </select>
                                      </div>
                                      <div className="col col-sm-6">
                                          <select className="form-control" name="events" defaultValue="I Am Attending*">
                                              <option disabled value="I Am Attending*">I Am Attending*</option>
                                              <option>Al events</option>
                                              <option>Wedding ceremony</option>
                                              <option>Reception party</option>
                                          </select>
                                      </div>
                                      <div className="col-12">
                                          <textarea className="contact-textarea" placeholder="Message" name="notes"></textarea>
                                      </div>
                                      <div className="col-12 text-center">
                                          <button id="submit" className="submit">Send Invitation</button>
                                          <span id="loader"><i className="fa fa-refresh fa-spin fa-3x fa-fw"></i></span>
                                      </div>
                                      <div className="col col-md-12 success-error-message">
                                          <div id="success">Thank you</div>
                                          <div id="error"> Error occurred while sending email. Please try again later. </div>
                                      </div>
                                  </div>
                              </form>
                          </div>
                      </div>
                  </div>
              </div>
          </div>
      </div>
      {/* guest-area end */}

      {/* Gift Registration start */}
      <div className="Gift-area pt--100 pb--30">
        <div className="container">
          <div className="col-12">
            <div className="section-title text-center">
              <h2>Gift Registration</h2>
              <p>There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised.</p>
            </div>
          </div>
          <div className="gift-item">
            <div className="Gift-carousel owl-carousel d-flex justify-content-around align-items-center flex-wrap">
              <Image 
                src="/assets/img/gift/3.png" 
                alt="gift partner" 
                width={150} 
                height={80} 
                style={{ objectFit: 'contain' }}
              />
              <Image 
                src="/assets/img/gift/2.png" 
                alt="gift partner" 
                width={150} 
                height={80} 
                style={{ objectFit: 'contain' }}
              />
              <Image 
                src="/assets/img/gift/3.png" 
                alt="gift partner" 
                width={150} 
                height={80} 
                style={{ objectFit: 'contain' }}
              />
              <Image 
                src="/assets/img/gift/4.png" 
                alt="gift partner" 
                width={150} 
                height={80} 
                style={{ objectFit: 'contain' }}
              />
            </div>
          </div>
        </div>
      </div>
      {/* Gift Registration end */}

      {/* footer-area start */}
      <div className="footer-area">
          <div className="container">
              <div className="footer-content">
                  <div className="content-sub">
                      <h2>Thank You</h2>
                      <span>For Being With Us</span>
                  </div>
              </div>
          </div>
      </div>
      {/* footer-area start */}

      {/* strat music-box */}
      <div className="music-box music-box-2">
          <button className="music-box-toggle-btn">
              <i className="fa fa-music" aria-hidden="true"></i>
          </button>
          <div className="music-holder">
              <iframe src="https://w.soundcloud.com/player/?url=https%3A//api.soundcloud.com/tracks/102137206&amp;auto_play=true&amp;hide_related=false&amp;show_comments=true&amp;show_user=true&amp;show_reposts=false&amp;visual=true"></iframe>
          </div>
      </div>
      {/* end music box */}
    </>
  );
}
