import CMSAdmin from '../components/CMSAdmin';
import SEO from '../components/SEO';

export default function Admin() {
  return (
    <>
      <SEO
        title="CMS Admin - Travel Agency"
        description="Content Management System"
        keywords="cms, admin"
      />
      <CMSAdmin />
    </>
  );
}

