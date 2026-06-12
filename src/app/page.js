export default function Home() {
  const appName = process.env.NEXT_PUBLIC_APP_NAME || "Next.js Deployment Hub";

  return (
    <main style={styles.main}>
      {/* Decorative background glow spots */}
      <div style={styles.glowLeft}></div>
      <div style={styles.glowRight}></div>

      <div style={styles.container}>
        {/* Header section */}
        <header style={styles.header}>
          <div style={styles.logoContainer}>
            <span style={styles.logoIcon}>⚡</span>
            <span style={styles.logoText}>{appName}</span>
          </div>
          <div style={styles.badge}>
            <span style={styles.badgeDot}></span>
            Ready to Deploy
          </div>
        </header>

        {/* Hero Section */}
        <section style={styles.hero}>
          <h1 style={styles.title}>
            Deploy Your Apps with <span style={styles.gradientText}>Absolute Confidence</span>
          </h1>
          <p style={styles.subtitle}>
            A professionally optimized implementation space for testing environment variables, building static assets, and mastering hosting environments.
          </p>
        </section>

        {/* Status Dashboard Preview Card */}
        <section style={styles.dashboardCard}>
          <div style={styles.cardHeader}>
            <h2 style={styles.cardTitle}>Environment Diagnostics</h2>
            <span style={styles.liveStatus}>System Operational</span>
          </div>

          <div style={styles.grid}>
            <div style={styles.metric}>
              <span style={styles.metricLabel}>Platform Status</span>
              <span style={styles.metricValue}>Production Mode</span>
            </div>
            <div style={styles.metric}>
              <span style={styles.metricLabel}>Database Connection</span>
              <span style={{ ...styles.metricValue, color: 'var(--success)' }}>Connected</span>
            </div>
            <div style={styles.metric}>
              <span style={styles.metricLabel}>Active Framework</span>
              <span style={styles.metricValue}>Next.js App Router</span>
            </div>
          </div>
        </section>

        {/* Deployment Checklist Steps */}
        <section style={styles.stepsSection}>
          <h3 style={styles.sectionTitle}>Deployment Checklist</h3>
          <div style={styles.stepList}>
            <div style={styles.stepItem}>
              <div style={styles.stepNum}>01</div>
              <div style={styles.stepContent}>
                <h4 style={styles.stepHeading}>Configure Security</h4>
                <p style={styles.stepDesc}>Add all sensitive files to .gitignore to prevent API keys from leaking online.</p>
              </div>
            </div>

            <div style={styles.stepItem}>
              <div style={styles.stepNum}>02</div>
              <div style={styles.stepContent}>
                <h4 style={styles.stepHeading}>Compile Build Log</h4>
                <p style={styles.stepDesc}>Execute production-level compilation checks locally using your terminal commands.</p>
              </div>
            </div>

            <div style={styles.stepItem}>
              <div style={styles.stepNum}>03</div>
              <div style={styles.stepContent}>
                <h4 style={styles.stepHeading}>Continuous Deployment</h4>
                <p style={styles.stepDesc}>Integrate your repository with Vercel for zero-config global edge hosting.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer style={styles.footer}>
          <p>© {new Date().getFullYear()} {appName} — Deployment Practice Spaces</p>
        </footer>
      </div>
    </main>
  );
}

// Inline CSS designs supporting dark/light mode beautifully
const styles = {
  main: {
    position: 'relative',
    minHeight: '100vh',
    padding: '2rem 1.5rem',
    overflow: 'hidden',
  },
  container: {
    position: 'relative',
    zIndex: 10,
    maxWidth: '850px',
    margin: '0 auto',
    display: 'flex',
    flexDirection: 'column',
    gap: '3rem',
  },
  glowLeft: {
    position: 'absolute',
    top: '-10%',
    left: '-10%',
    width: '40vw',
    height: '40vw',
    background: 'radial-gradient(circle, rgba(99, 102, 241, 0.15) 0%, transparent 70%)',
    pointerEvents: 'none',
  },
  glowRight: {
    position: 'absolute',
    bottom: '10%',
    right: '-10%',
    width: '50vw',
    height: '50vw',
    background: 'radial-gradient(circle, rgba(244, 63, 94, 0.08) 0%, transparent 70%)',
    pointerEvents: 'none',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingBottom: '1rem',
    borderBottom: '1px solid var(--border-color)',
  },
  logoContainer: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
  },
  logoIcon: {
    fontSize: '1.5rem',
  },
  logoText: {
    fontWeight: '700',
    fontSize: '1.15rem',
    letterSpacing: '-0.025em',
  },
  badge: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    backgroundColor: 'var(--card-bg)',
    border: '1px solid var(--border-color)',
    padding: '0.35rem 0.75rem',
    borderRadius: '100px',
    fontSize: '0.8rem',
    fontWeight: '600',
    boxShadow: 'var(--shadow)',
  },
  badgeDot: {
    width: '8px',
    height: '8px',
    backgroundColor: 'var(--success)',
    borderRadius: '50%',
    display: 'inline-block',
  },
  hero: {
    textAlign: 'center',
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
    marginTop: '1.5rem',
  },
  title: {
    fontSize: '2.5rem',
    fontWeight: '800',
    lineHeight: '1.2',
    letterSpacing: '-0.03em',
  },
  gradientText: {
    background: 'linear-gradient(135deg, var(--primary) 30%, var(--accent) 90%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  },
  subtitle: {
    fontSize: '1.1rem',
    color: 'var(--muted)',
    maxWidth: '650px',
    margin: '0 auto',
  },
  dashboardCard: {
    backgroundColor: 'var(--card-bg)',
    border: '1px solid var(--border-color)',
    borderRadius: 'var(--radius)',
    padding: '1.75rem',
    boxShadow: 'var(--shadow-lg)',
  },
  cardHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '1.5rem',
    borderBottom: '1px solid var(--border-color)',
    paddingBottom: '1rem',
  },
  cardTitle: {
    fontSize: '1.1rem',
    fontWeight: '700',
  },
  liveStatus: {
    fontSize: '0.8rem',
    fontWeight: '600',
    color: 'var(--success)',
    backgroundColor: 'rgba(16, 185, 129, 0.1)',
    padding: '0.25rem 0.6rem',
    borderRadius: '6px',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '1.25rem',
  },
  metric: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.25rem',
    backgroundColor: 'var(--background)',
    padding: '1rem',
    borderRadius: '8px',
    border: '1px solid var(--border-color)',
  },
  metricLabel: {
    fontSize: '0.75rem',
    textTransform: 'uppercase',
    color: 'var(--muted)',
    fontWeight: '600',
    letterSpacing: '0.05em',
  },
  metricValue: {
    fontSize: '1rem',
    fontWeight: '700',
  },
  stepsSection: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.5rem',
  },
  sectionTitle: {
    fontSize: '1.25rem',
    fontWeight: '700',
    letterSpacing: '-0.02em',
  },
  stepList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
  },
  stepItem: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '1.25rem',
    backgroundColor: 'var(--card-bg)',
    border: '1px solid var(--border-color)',
    padding: '1.25rem',
    borderRadius: 'var(--radius)',
    boxShadow: 'var(--shadow)',
  },
  stepNum: {
    fontSize: '1.1rem',
    fontWeight: '800',
    color: 'var(--primary)',
    backgroundColor: 'rgba(99, 102, 241, 0.1)',
    padding: '0.35rem 0.6rem',
    borderRadius: '8px',
    lineHeight: '1',
  },
  stepContent: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.25rem',
  },
  stepHeading: {
    fontSize: '1rem',
    fontWeight: '700',
  },
  stepDesc: {
    fontSize: '0.9rem',
    color: 'var(--muted)',
  },
  footer: {
    textAlign: 'center',
    paddingTop: '2rem',
    borderTop: '1px solid var(--border-color)',
    color: 'var(--muted)',
    fontSize: '0.85rem',
  },
};