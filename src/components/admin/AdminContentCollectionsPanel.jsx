import { CardControls, CollectionCard, Field, LinesField, PanelSection, SelectField, TextareaField } from './AdminFields';
import { GALLERY_LAYOUT_OPTIONS, MEDIA_TYPE_OPTIONS, asNumber, createId, matchesSearch } from './adminUtils';
import styles from '../../pages/AdminPage.module.css';

function nestedUpdate(items, itemId, patch) {
  return items.map((item) => (item.id === itemId ? { ...item, ...patch } : item));
}

export default function AdminContentCollectionsPanel({
  section,
  profile,
  query,
  addArrayItem,
  updateArrayItem,
  deleteArrayItem,
  moveArrayItem,
  updatePath,
  onImportProjects,
  projectsSyncing,
}) {
  if (section === 'results') {
    return (
      <PanelSection kicker="Results band" title="Stats and marquee band" description="Edit the proof counters and the marquee language that carries early credibility on the homepage.">
        <div className={styles.formGrid}>
          <Field label="Section kicker" value={profile.ui?.statsBand?.kicker} onChange={(value) => updatePath('ui.statsBand.kicker', value)} />
          <Field label="Section title" value={profile.ui?.statsBand?.title} onChange={(value) => updatePath('ui.statsBand.title', value)} />
          <Field label="Section title accent" value={profile.ui?.statsBand?.titleAccent} onChange={(value) => updatePath('ui.statsBand.titleAccent', value)} />
          <LinesField label="Marquee items" value={profile.ui?.statsBand?.marqueeItems} onChange={(value) => updatePath('ui.statsBand.marqueeItems', value)} help="One line per looping proof phrase." />
        </div>

        <div className={styles.collectionHeader}>
          <h3>Stats band cards</h3>
          <button type="button" className="btn-outline-dark" onClick={() => addArrayItem('statsBand', { id: createId('band'), label: 'New proof', value: 1, suffix: '+', divisor: 1 })}>
            Add stat card
          </button>
        </div>
        <div className={styles.collectionStack}>
          {profile.statsBand.filter((item) => matchesSearch(item, query)).map((item, index) => (
            <CollectionCard
              key={item.id}
              index={index}
              title={item.label}
              subtitle="Stats band card"
              controls={
                <CardControls
                  onMoveUp={() => moveArrayItem('statsBand', item.id, 'up')}
                  onMoveDown={() => moveArrayItem('statsBand', item.id, 'down')}
                  onDelete={() => deleteArrayItem('statsBand', item.id)}
                  disableUp={index === 0}
                  disableDown={index === profile.statsBand.length - 1}
                />
              }
            >
              <Field label="Label" value={item.label} onChange={(value) => updateArrayItem('statsBand', item.id, { label: value })} />
              <Field label="Value" type="number" value={item.value} onChange={(value) => updateArrayItem('statsBand', item.id, { value: asNumber(value, 0) })} />
              <Field label="Suffix" value={item.suffix} onChange={(value) => updateArrayItem('statsBand', item.id, { suffix: value })} />
              <Field label="Divisor" type="number" value={item.divisor} onChange={(value) => updateArrayItem('statsBand', item.id, { divisor: asNumber(value, 1) })} />
            </CollectionCard>
          ))}
        </div>
      </PanelSection>
    );
  }

  if (section === 'skills') {
    return (
      <PanelSection kicker="Capabilities" title="Skill clusters" description="This page controls the capabilities section headline and the underlying skill-group cards.">
        <div className={styles.formGrid}>
          <Field label="Section kicker" value={profile.ui?.skills?.kicker} onChange={(value) => updatePath('ui.skills.kicker', value)} />
          <Field label="Section title" value={profile.ui?.skills?.title} onChange={(value) => updatePath('ui.skills.title', value)} />
          <Field label="Section accent" value={profile.ui?.skills?.titleAccent} onChange={(value) => updatePath('ui.skills.titleAccent', value)} />
          <Field label="Section suffix" value={profile.ui?.skills?.titleSuffix} onChange={(value) => updatePath('ui.skills.titleSuffix', value)} />
          <TextareaField label="Section copy" value={profile.ui?.skills?.copy} onChange={(value) => updatePath('ui.skills.copy', value)} rows={4} />
          <Field label="Summary title" value={profile.ui?.skills?.summaryTitle} onChange={(value) => updatePath('ui.skills.summaryTitle', value)} />
          <TextareaField label="Summary copy" value={profile.ui?.skills?.summaryCopy} onChange={(value) => updatePath('ui.skills.summaryCopy', value)} rows={4} />
          <Field label="Preview CTA label" value={profile.ui?.skills?.pageCtaLabel} onChange={(value) => updatePath('ui.skills.pageCtaLabel', value)} />
        </div>

        <div className={styles.collectionHeader}>
          <h3>Skill groups</h3>
          <button type="button" className="btn-outline-dark" onClick={() => addArrayItem('skills', { id: createId('skill'), category: 'New category', tags: ['Add a tool'] })}>
            Add skill cluster
          </button>
        </div>
        <div className={styles.collectionStack}>
          {profile.skills.filter((item) => matchesSearch(item, query)).map((item, index) => (
            <CollectionCard
              key={item.id}
              index={index}
              title={item.category}
              subtitle={`${item.tags.length} tags`}
              controls={
                <CardControls
                  onMoveUp={() => moveArrayItem('skills', item.id, 'up')}
                  onMoveDown={() => moveArrayItem('skills', item.id, 'down')}
                  onDelete={() => deleteArrayItem('skills', item.id)}
                  disableUp={index === 0}
                  disableDown={index === profile.skills.length - 1}
                />
              }
            >
              <Field label="Category" value={item.category} onChange={(value) => updateArrayItem('skills', item.id, { category: value })} />
              <LinesField label="Tags" value={item.tags} onChange={(value) => updateArrayItem('skills', item.id, { tags: value })} />
            </CollectionCard>
          ))}
        </div>
      </PanelSection>
    );
  }

  if (section === 'experience') {
    return (
      <PanelSection kicker="Timeline" title="Experience cards" description="Edit the horizontal career story and the closing call-to-action card.">
        <div className={styles.formGrid}>
          <Field label="Section kicker" value={profile.ui?.experience?.kicker} onChange={(value) => updatePath('ui.experience.kicker', value)} />
          <Field label="Section title" value={profile.ui?.experience?.title} onChange={(value) => updatePath('ui.experience.title', value)} />
          <Field label="Section accent" value={profile.ui?.experience?.titleAccent} onChange={(value) => updatePath('ui.experience.titleAccent', value)} />
          <TextareaField label="Section copy" value={profile.ui?.experience?.copy} onChange={(value) => updatePath('ui.experience.copy', value)} rows={4} />
          <Field label="End label" value={profile.ui?.experience?.endLabel} onChange={(value) => updatePath('ui.experience.endLabel', value)} />
          <Field label="End title" value={profile.ui?.experience?.endTitle} onChange={(value) => updatePath('ui.experience.endTitle', value)} />
          <TextareaField label="End copy" value={profile.ui?.experience?.endCopy} onChange={(value) => updatePath('ui.experience.endCopy', value)} rows={4} />
          <Field label="End CTA label" value={profile.ui?.experience?.endCtaLabel} onChange={(value) => updatePath('ui.experience.endCtaLabel', value)} />
          <Field label="Preview CTA label" value={profile.ui?.experience?.pageCtaLabel} onChange={(value) => updatePath('ui.experience.pageCtaLabel', value)} />
        </div>

        <div className={styles.collectionHeader}>
          <h3>Experience timeline</h3>
          <button type="button" className="btn-outline-dark" onClick={() => addArrayItem('experience', { id: createId('exp'), date: 'Add date', badge: '', role: 'New role', org: 'Organization', points: ['Add a proof point'] })}>
            Add experience
          </button>
        </div>
        <div className={styles.collectionStack}>
          {profile.experience.filter((item) => matchesSearch(item, query)).map((item, index) => (
            <CollectionCard
              key={item.id}
              index={index}
              title={item.role}
              subtitle={item.org}
              controls={
                <CardControls
                  onMoveUp={() => moveArrayItem('experience', item.id, 'up')}
                  onMoveDown={() => moveArrayItem('experience', item.id, 'down')}
                  onDelete={() => deleteArrayItem('experience', item.id)}
                  disableUp={index === 0}
                  disableDown={index === profile.experience.length - 1}
                />
              }
            >
              <Field label="Date range" value={item.date} onChange={(value) => updateArrayItem('experience', item.id, { date: value })} />
              <Field label="Badge" value={item.badge} onChange={(value) => updateArrayItem('experience', item.id, { badge: value })} />
              <Field label="Role" value={item.role} onChange={(value) => updateArrayItem('experience', item.id, { role: value })} />
              <Field label="Organization" value={item.org} onChange={(value) => updateArrayItem('experience', item.id, { org: value })} />
              <LinesField label="Bullet points" value={item.points} onChange={(value) => updateArrayItem('experience', item.id, { points: value })} />
            </CollectionCard>
          ))}
        </div>
      </PanelSection>
    );
  }

  if (section === 'projects') {
    const projectItems = profile.projects?.items || [];
    const featuredNames = profile.projects?.featuredRepoNames || [];

    return (
      <PanelSection
        kicker="GitHub import"
        title="Projects section"
        description="Import project data from GitHub, tune the section copy, and manually curate the stored showcase list."
        actions={
          <button type="button" className="btn-lime" onClick={onImportProjects} disabled={projectsSyncing}>
            {projectsSyncing ? 'Importing...' : 'Import from GitHub'}
          </button>
        }
      >
        <div className={styles.formGrid}>
          <Field label="GitHub username" value={profile.projects?.githubUsername} onChange={(value) => updatePath('projects.githubUsername', value)} />
          <Field label="GitHub URL" value={profile.projects?.githubUrl} onChange={(value) => updatePath('projects.githubUrl', value)} />
          <SelectField
            label="Include forks"
            value={profile.projects?.includeForks ? 'yes' : 'no'}
            onChange={(value) => updatePath('projects.includeForks', value === 'yes')}
            options={[
              { value: 'no', label: 'No forks' },
              { value: 'yes', label: 'Include forks' },
            ]}
          />
          <Field label="Last imported" value={profile.projects?.lastImportedAt || ''} onChange={(value) => updatePath('projects.lastImportedAt', value)} />
          <Field label="Section kicker" value={profile.ui?.projects?.kicker} onChange={(value) => updatePath('ui.projects.kicker', value)} />
          <Field label="Section title" value={profile.ui?.projects?.title} onChange={(value) => updatePath('ui.projects.title', value)} />
          <Field label="Section accent" value={profile.ui?.projects?.titleAccent} onChange={(value) => updatePath('ui.projects.titleAccent', value)} />
          <TextareaField label="Section copy" value={profile.ui?.projects?.copy} onChange={(value) => updatePath('ui.projects.copy', value)} rows={4} />
          <Field label="Featured kicker" value={profile.ui?.projects?.featuredKicker} onChange={(value) => updatePath('ui.projects.featuredKicker', value)} />
          <Field label="Featured title" value={profile.ui?.projects?.featuredTitle} onChange={(value) => updatePath('ui.projects.featuredTitle', value)} />
          <TextareaField label="Featured copy" value={profile.ui?.projects?.featuredCopy} onChange={(value) => updatePath('ui.projects.featuredCopy', value)} rows={4} />
          <Field label="Archive kicker" value={profile.ui?.projects?.archiveKicker} onChange={(value) => updatePath('ui.projects.archiveKicker', value)} />
          <Field label="Archive title" value={profile.ui?.projects?.archiveTitle} onChange={(value) => updatePath('ui.projects.archiveTitle', value)} />
          <TextareaField label="Archive copy" value={profile.ui?.projects?.archiveCopy} onChange={(value) => updatePath('ui.projects.archiveCopy', value)} rows={4} />
          <Field label="Source label" value={profile.ui?.projects?.sourceLabel} onChange={(value) => updatePath('ui.projects.sourceLabel', value)} />
          <Field label="Preview CTA label" value={profile.ui?.projects?.pageCtaLabel} onChange={(value) => updatePath('ui.projects.pageCtaLabel', value)} />
          <LinesField label="Featured repo names" value={featuredNames} onChange={(value) => updatePath('projects.featuredRepoNames', value)} help="Use exact GitHub repo names, one per line." />
        </div>

        <div className={styles.collectionHeader}>
          <h3>Imported project cards</h3>
          <button
            type="button"
            className="btn-outline-dark"
            onClick={() =>
              updatePath('projects.items', [
                ...projectItems,
                {
                  id: createId('project'),
                  name: 'New project',
                  repoName: 'new-project',
                  description: 'Add a project description.',
                  repoUrl: '',
                  liveUrl: '',
                  language: 'Web product',
                  topics: ['Add topic'],
                  updatedAt: new Date().toISOString(),
                  stars: 0,
                  forks: 0,
                  featured: false,
                  imageUrl: '',
                  imageAlt: '',
                },
              ])
            }
          >
            Add project manually
          </button>
        </div>
        <div className={styles.collectionStack}>
          {projectItems.filter((item) => matchesSearch(item, query)).map((item, index) => (
            <CollectionCard
              key={item.id}
              index={index}
              title={item.name}
              subtitle={item.repoName}
              controls={
                <CardControls
                  onMoveUp={() => updatePath('projects.items', moveItem(projectItems, index, index - 1))}
                  onMoveDown={() => updatePath('projects.items', moveItem(projectItems, index, index + 1))}
                  onDelete={() => updatePath('projects.items', projectItems.filter((project) => project.id !== item.id))}
                  disableUp={index === 0}
                  disableDown={index === projectItems.length - 1}
                />
              }
            >
              <Field label="Project name" value={item.name} onChange={(value) => updatePath('projects.items', nestedUpdate(projectItems, item.id, { name: value }))} />
              <Field label="Repo name" value={item.repoName} onChange={(value) => updatePath('projects.items', nestedUpdate(projectItems, item.id, { repoName: value }))} />
              <Field label="Language" value={item.language} onChange={(value) => updatePath('projects.items', nestedUpdate(projectItems, item.id, { language: value }))} />
              <Field label="Repository URL" value={item.repoUrl} onChange={(value) => updatePath('projects.items', nestedUpdate(projectItems, item.id, { repoUrl: value }))} />
              <Field label="Live URL" value={item.liveUrl} onChange={(value) => updatePath('projects.items', nestedUpdate(projectItems, item.id, { liveUrl: value }))} />
              <Field label="Preview image URL" value={item.imageUrl || ''} onChange={(value) => updatePath('projects.items', nestedUpdate(projectItems, item.id, { imageUrl: value }))} />
              <Field label="Preview image alt" value={item.imageAlt || ''} onChange={(value) => updatePath('projects.items', nestedUpdate(projectItems, item.id, { imageAlt: value }))} />
              <SelectField
                label="Featured"
                value={item.featured ? 'yes' : 'no'}
                onChange={(value) => updatePath('projects.items', nestedUpdate(projectItems, item.id, { featured: value === 'yes' }))}
                options={[
                  { value: 'yes', label: 'Featured' },
                  { value: 'no', label: 'Standard' },
                ]}
              />
              <TextareaField label="Description" value={item.description} onChange={(value) => updatePath('projects.items', nestedUpdate(projectItems, item.id, { description: value }))} rows={4} />
              <LinesField label="Topics" value={item.topics} onChange={(value) => updatePath('projects.items', nestedUpdate(projectItems, item.id, { topics: value }))} />
            </CollectionCard>
          ))}
        </div>
      </PanelSection>
    );
  }

  if (section === 'gallery') {
    return (
      <PanelSection kicker="Proof wall" title="Gallery tiles" description="Edit the proof-of-delivery wall and the copy that introduces it on the site.">
        <div className={styles.formGrid}>
          <Field label="Section kicker" value={profile.ui?.gallery?.kicker} onChange={(value) => updatePath('ui.gallery.kicker', value)} />
          <Field label="Section title" value={profile.ui?.gallery?.title} onChange={(value) => updatePath('ui.gallery.title', value)} />
          <Field label="Section accent" value={profile.ui?.gallery?.titleAccent} onChange={(value) => updatePath('ui.gallery.titleAccent', value)} />
          <TextareaField label="Section copy" value={profile.ui?.gallery?.copy} onChange={(value) => updatePath('ui.gallery.copy', value)} rows={4} />
          <LinesField label="Marquee items" value={profile.ui?.gallery?.marqueeItems} onChange={(value) => updatePath('ui.gallery.marqueeItems', value)} help="One line per marquee item." />
        </div>

        <div className={styles.collectionHeader}>
          <h3>Gallery tiles</h3>
          <button type="button" className="btn-outline-dark" onClick={() => addArrayItem('gallery', { id: createId('gallery'), layout: 'small', media: 'gallery-feature', mediaType: 'image', tag: 'New tile', title: 'Add title', alt: 'Describe the image' })}>
            Add gallery tile
          </button>
        </div>
        <div className={styles.collectionStack}>
          {profile.gallery.filter((item) => matchesSearch(item, query)).map((item, index) => (
            <CollectionCard
              key={item.id}
              index={index}
              title={item.tag}
              subtitle={item.layout}
              controls={
                <CardControls
                  onMoveUp={() => moveArrayItem('gallery', item.id, 'up')}
                  onMoveDown={() => moveArrayItem('gallery', item.id, 'down')}
                  onDelete={() => deleteArrayItem('gallery', item.id)}
                  disableUp={index === 0}
                  disableDown={index === profile.gallery.length - 1}
                />
              }
            >
              <SelectField label="Layout" value={item.layout} onChange={(value) => updateArrayItem('gallery', item.id, { layout: value })} options={GALLERY_LAYOUT_OPTIONS} />
              <SelectField label="Media type" value={item.mediaType} onChange={(value) => updateArrayItem('gallery', item.id, { mediaType: value })} options={MEDIA_TYPE_OPTIONS} />
              <Field label="Media id or URL" value={item.media} onChange={(value) => updateArrayItem('gallery', item.id, { media: value })} list="admin-media-library" />
              <Field label="Tag" value={item.tag} onChange={(value) => updateArrayItem('gallery', item.id, { tag: value })} />
              <Field label="Title" value={item.title} onChange={(value) => updateArrayItem('gallery', item.id, { title: value })} />
              <Field label="Alt text" value={item.alt} onChange={(value) => updateArrayItem('gallery', item.id, { alt: value })} />
            </CollectionCard>
          ))}
        </div>
      </PanelSection>
    );
  }

  if (section === 'proof') {
    return (
      <PanelSection kicker="Trust layer" title="Institutions, certifications, and clients" description="This page powers the credibility block and partner rail on the public website.">
        <div className={styles.formGrid}>
          <Field label="Section kicker" value={profile.ui?.proof?.kicker} onChange={(value) => updatePath('ui.proof.kicker', value)} />
          <Field label="Section title" value={profile.ui?.proof?.title} onChange={(value) => updatePath('ui.proof.title', value)} />
          <Field label="Section line two" value={profile.ui?.proof?.titleLineTwo} onChange={(value) => updatePath('ui.proof.titleLineTwo', value)} />
          <Field label="Section accent" value={profile.ui?.proof?.titleAccent} onChange={(value) => updatePath('ui.proof.titleAccent', value)} />
          <TextareaField label="Section copy" value={profile.ui?.proof?.copy} onChange={(value) => updatePath('ui.proof.copy', value)} rows={4} />
          <Field label="Institution label" value={profile.ui?.proof?.institutionLabel} onChange={(value) => updatePath('ui.proof.institutionLabel', value)} />
          <Field label="Note label" value={profile.ui?.proof?.noteLabel} onChange={(value) => updatePath('ui.proof.noteLabel', value)} />
          <TextareaField label="Note title" value={profile.ui?.proof?.noteTitle} onChange={(value) => updatePath('ui.proof.noteTitle', value)} rows={4} />
          <Field label="Preview CTA label" value={profile.ui?.proof?.pageCtaLabel} onChange={(value) => updatePath('ui.proof.pageCtaLabel', value)} />
        </div>

        <div className={styles.collectionHeader}>
          <h3>Institutions</h3>
          <button type="button" className="btn-outline-dark" onClick={() => addArrayItem('institutions', { id: createId('inst'), no: '00', name: 'New institution', location: 'City, State', programme: 'Program' })}>
            Add institution
          </button>
        </div>
        <div className={styles.collectionStack}>
          {profile.institutions.filter((item) => matchesSearch(item, query)).map((item, index) => (
            <CollectionCard
              key={item.id}
              index={index}
              title={item.name}
              subtitle={item.location}
              controls={
                <CardControls
                  onMoveUp={() => moveArrayItem('institutions', item.id, 'up')}
                  onMoveDown={() => moveArrayItem('institutions', item.id, 'down')}
                  onDelete={() => deleteArrayItem('institutions', item.id)}
                  disableUp={index === 0}
                  disableDown={index === profile.institutions.length - 1}
                />
              }
            >
              <Field label="Number" value={item.no} onChange={(value) => updateArrayItem('institutions', item.id, { no: value })} />
              <Field label="Name" value={item.name} onChange={(value) => updateArrayItem('institutions', item.id, { name: value })} />
              <Field label="Location" value={item.location} onChange={(value) => updateArrayItem('institutions', item.id, { location: value })} />
              <Field label="Programme" value={item.programme} onChange={(value) => updateArrayItem('institutions', item.id, { programme: value })} />
            </CollectionCard>
          ))}
        </div>

        <div className={styles.collectionHeader}>
          <h3>Certifications</h3>
          <button type="button" className="btn-outline-dark" onClick={() => addArrayItem('certifications', { id: createId('cert'), logo: 'AI', from: 'Issuer', name: 'Certification name', desc: 'Certification description' })}>
            Add certification
          </button>
        </div>
        <div className={styles.collectionStack}>
          {profile.certifications.filter((item) => matchesSearch(item, query)).map((item, index) => (
            <CollectionCard
              key={item.id}
              index={index}
              title={item.name}
              subtitle={item.from}
              controls={
                <CardControls
                  onMoveUp={() => moveArrayItem('certifications', item.id, 'up')}
                  onMoveDown={() => moveArrayItem('certifications', item.id, 'down')}
                  onDelete={() => deleteArrayItem('certifications', item.id)}
                  disableUp={index === 0}
                  disableDown={index === profile.certifications.length - 1}
                />
              }
            >
              <Field label="Logo text" value={item.logo} onChange={(value) => updateArrayItem('certifications', item.id, { logo: value })} />
              <Field label="Issuer" value={item.from} onChange={(value) => updateArrayItem('certifications', item.id, { from: value })} />
              <Field label="Name" value={item.name} onChange={(value) => updateArrayItem('certifications', item.id, { name: value })} />
              <TextareaField label="Description" value={item.desc} onChange={(value) => updateArrayItem('certifications', item.id, { desc: value })} rows={4} />
            </CollectionCard>
          ))}
        </div>

        <div className={styles.collectionHeader}>
          <h3>Clients and partners</h3>
          <button type="button" className="btn-outline-dark" onClick={() => addArrayItem('clients', { id: createId('client'), name: 'New client', role: 'Engagement role' })}>
            Add client
          </button>
        </div>
        <div className={styles.collectionStack}>
          {profile.clients.filter((item) => matchesSearch(item, query)).map((item, index) => (
            <CollectionCard
              key={item.id}
              index={index}
              title={item.name}
              subtitle={item.role}
              controls={
                <CardControls
                  onMoveUp={() => moveArrayItem('clients', item.id, 'up')}
                  onMoveDown={() => moveArrayItem('clients', item.id, 'down')}
                  onDelete={() => deleteArrayItem('clients', item.id)}
                  disableUp={index === 0}
                  disableDown={index === profile.clients.length - 1}
                />
              }
            >
              <Field label="Name" value={item.name} onChange={(value) => updateArrayItem('clients', item.id, { name: value })} />
              <Field label="Role" value={item.role} onChange={(value) => updateArrayItem('clients', item.id, { role: value })} />
            </CollectionCard>
          ))}
        </div>
      </PanelSection>
    );
  }

  return null;
}

function moveItem(items, fromIndex, toIndex) {
  if (toIndex < 0 || toIndex >= items.length) return items;
  const next = [...items];
  const [item] = next.splice(fromIndex, 1);
  next.splice(toIndex, 0, item);
  return next;
}
