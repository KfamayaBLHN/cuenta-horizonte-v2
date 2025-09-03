import Images from "@/components/Images";

export default props => {
  const site_url = process.env.NEXT_PUBLIC_SITE_URL;
  const sources = {
    ImagenSeccion3: {
      src: "/imagenes/seccion_extra/mujer/img-secondaryhorizontelife-blhn-agosto2025-01-1x.webp",
      src_2x: "/imagenes/seccion_extra/mujer/img-secondaryhorizontelife-blhn-agosto2025-01-2x.webp",
      alt: "Mujer alegre revisando los requisitos para aperturar su cuenta horizonte life",
      title: "Mujer alegre revisando los requisitos para aperturar su cuenta horizonte life",
      w: 500,
      h: 500
    }
  };

  return (
    <section
      className="section-3 d-flex flex-column justify-content-center"
      id="requisitos"
      style={{
        height: 'auto',
        minHeight: '385px'
      }}
    >
      <article className="container-fluid h-100">
        <div class="d-none d-md-block d-xl-none text-center mb-4">
          <h2 className="h2 text-center">
            El banco que le invita a ahorrar
          </h2>
          <h3 style={{
            fontSize: '1.5rem',
            fontWeight: '300',
            color: '#fff'
          }}>Para que sus ahorros generen más</h3>
        </div>

        <div className="row gx-0 flex-column-reverse flex-md-row h-100 section-3-content">

          {/* Imagen */}
          <div className="col-12 col-md-6 d-flex justify-content-center align-items-end d-block d-md-none">
            <p className="p-promo-movil pt-3 text-center" style={{ fontWeight: '300', color: '#FFF', fontSize: '13px' }}>*Condiciones aplican.</p>
          </div>
          <div className="col-12 col-md-6 d-flex justify-content-center align-items-end">
            <Images
              className="img-fluid object-fit-contain"
              source={sources}
              name="ImagenSeccion3"
            />
          </div>

          {/* Texto */}
          <div className="col-12 col-md-6 d-flex flex-column justify-content-center ps-2 pe-2 text-white movilDiv">
            {/* Tablet -desktop */}
            <h2 className="h2 d-block d-md-none d-xl-block">
              El banco que le invita a ahorrar
            </h2>
            <h3 className="h3 d-block d-md-none d-xl-block" style={{ fontSize: '1.5rem', fontWeight: '300' }}>
              Para que sus ahorros generen más
            </h3>
            <p className="p-principal" style={{ fontWeight: '300' }}>
              Con la <strong>Cuenta de Ahorro Horizonte Life</strong> disfrute de los beneficios:
            </p>

            <div className="d-flex flex-lg-row movilCenter gap-4 d-none d-md-block d-xl-none align-items-start">
              <img
                src={`${site_url}/imagenes/seccion_extra/iconos/icn-content-se-box-bono-vector-blhn-tablet-01.svg`}
                alt="Icono bono"
                title="Bono de bienvenida"
                style={{ width: '160px', height: 'auto', marginRight: '10px' }}
                className="img-bono-bienvenida"
              />
              <img
                src={`${site_url}/imagenes/seccion_extra/iconos/icn-content-se-box-tasa-vector-blhn-tablet01.svg`}
                alt="Icono interés"
                title="Tasa de interés"
                style={{ width: '160px', height: 'auto' }}
              />
            </div>
            <div className="d-flex flex-column flex-lg-row movilCenter gap-4 d-block d-md-none d-xl-block">
              <img
                src={`${site_url}/imagenes/seccion_extra/iconos/icn-content-se-box-bono-vector-blhn-desktop-01.svg`}
                alt="Icono bono"
                title="Bono de bienvenida"
                style={{ width: '250px', height: 'auto', marginRight: '10px' }}
                className="img-bono-bienvenida"
              />
              <img
                src={`${site_url}/imagenes/seccion_extra/iconos/icn-content-se-box-tasa-vector-blhn-desktop-01.svg`}
                alt="Icono interés"
                title="Tasa de interés"
                style={{ width: '250px', height: 'auto' }}
              />
            </div>

            <a href="https://www.lafise.com/blh/banca-personal/cuenta-horizonte-life/solicitud-en-linea" className="btnsectionextra btn-light btn-cta mb-4" title="Solicita tu Cuenta Horizonte Life">
              ¡Solicite aquí!
            </a>

            <div className="d-none d-md-block">
              <p className="p-promo-tablet-desktop" style={{ fontWeight: '300', fontSize: '13px' }}>*Condiciones aplican.</p>
            </div>
          </div>
        </div>
      </article>
    </section>
  );
};
