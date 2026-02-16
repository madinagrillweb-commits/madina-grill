import SocialLinks from './SocialLinks';

const IMAX_DESIGN = {
  name: 'Imax Design',
  url: 'https://imax-design.com/',
  address: 'The Whitechapel Centre, 85 Myrdle St, London E1 1HQ',
  phone: '020 8985 8516',
};

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="footer-inner">
        <p className="footer-brand">Madina Grill</p>
        <SocialLinks variant="footer" />
        <p className="footer-copy">&copy; {year} Madina Grill. All rights reserved.</p>
        <div className="footer-powered">
          <p className="footer-powered-by">
            Powered by{' '}
            <a href={IMAX_DESIGN.url} target="_blank" rel="noopener noreferrer">
              {IMAX_DESIGN.name}
            </a>
          </p>
          <p className="footer-powered-link">
            <a href={IMAX_DESIGN.url} target="_blank" rel="noopener noreferrer">
              {IMAX_DESIGN.url}
            </a>
          </p>
          <p className="footer-powered-address">{IMAX_DESIGN.address}</p>
          <p className="footer-powered-phone">
            <a href={`tel:${IMAX_DESIGN.phone.replace(/\s/g, '')}`}>{IMAX_DESIGN.phone}</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
