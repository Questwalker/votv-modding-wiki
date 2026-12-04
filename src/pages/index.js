import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';

import Heading from '@theme/Heading';
import styles from './index.module.css';

function HomepageHeader() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <header className={clsx('hero hero--primary', styles.heroBanner)}>
      <div className="hero__background"></div>
      <div className="container">
        <p className="hero__subtitle hero__nomargin">Welcome to the</p>
        <Heading as="h1" className="hero__title">
          {siteConfig.title}
        </Heading>
        <p className="hero__subtitle">{siteConfig.tagline}</p>
        <div className={styles.buttons} style={{gap: '12px'}}>
          <Link
            className="button button--secondary button--lg"
            to="/docs/installing-mods">
            Learn to install Mods Here
          </Link>
          <Link
            className="button button--secondary button--lg"
            to="/docs/creating-mods/modding-intro">
            Get Creating Mods Here
          </Link>
        </div>
      </div>
    </header>
  );
}

<HomepageHeader />

export default function Home() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout
      title={`Home`}
      description="The Community Modding Wiki for Voices of the Void">
      <HomepageHeader />
    </Layout>
  );
}

/*This was a test of the Welcome info being on the home screen*/
function Welcome() {
  return (
      <main className={styles.about}>
        <h2>About the Wiki</h2>

        <p>This wiki will help you:</p>

        <ul>
          <li>Install mods</li>
          <li>Create your own mods</li>
          <li>Troubleshoot issues</li>
        </ul>

        <p>
          Use the navigation at the top to choose a section, then use the
          sidebar to find the guide you need.
        </p>

        <p>
          This documentation is maintained by Questwalker (@questwalker on
          Discord) and the modding community. Report issues in the
          EternityDev Discord.
        </p>

        <p>
          Want to help? Check out the{' '}
          <a href="https://github.com/Questwalker/votv-modding-wiki?tab=readme-ov-file#contributing">
            contributing directions
          </a>.
          Any kind of contribution is greatly appreciated!
        </p>
      </main>
  );
}
