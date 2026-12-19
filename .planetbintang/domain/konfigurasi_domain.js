/* Konfigurasi pusat nama domain PlanetBintang.io. */
(function(akar){
'use strict';
const data=Object.freeze({
  nama:'PLANETBINTANG.IO',
  domain:'planetbintang.io',
  domainWww:'www.planetbintang.io',
  pemilik:'planetbintang',
  repositori:'planetbintang/planetbintang.io',
  cabang:'io',
  sumber:'/',
  domainKhusus:'CNAME',
  alamatUtama:'https://planetbintang.io/',
  alamatCadangan:'https://planetbintang.github.io/planetbintang.io/',
  skema:'pb://',
  protokol:'https:',
  dns:Object.freeze({
    A:Object.freeze(['185.199.108.153','185.199.109.153','185.199.110.153','185.199.111.153']),
    AAAA:Object.freeze(['2606:50c0:8000::153','2606:50c0:8001::153','2606:50c0:8002::153','2606:50c0:8003::153']),
    CNAME:Object.freeze({nama:'www',tujuan:'planetbintang.github.io'})
  }),
  keamanan:Object.freeze({
    wajibHttps:true,
    verifikasiDomainDisarankan:true,
    alihArahOtomatis:false,
    catatan:'Aktifkan HTTPS setelah DNS dan sertifikat GitHub Pages tervalidasi.'
  })
});
akar.PBDomainKonfigurasi=data;
})(window);
