import AdminContentCollectionsPanel from './AdminContentCollectionsPanel';
import AdminContentTopPanel from './AdminContentTopPanel';
import AdminContentUtilityPanel from './AdminContentUtilityPanel';
import styles from '../../pages/AdminPage.module.css';

export default function AdminContentPanel(props) {
  return (
    <>
      <div className={styles.contentSubnav}>
        {props.sections.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`${styles.contentSubnavButton} ${props.section === item.id ? styles.contentSubnavButtonActive : ''}`}
            onClick={() => props.onSectionChange(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <AdminContentTopPanel
        section={props.section}
        heroStats={props.heroStats}
        navLinks={props.navLinks}
        profile={props.profile}
        query={props.query}
        updateField={props.updateField}
        updatePath={props.updatePath}
      />

      <AdminContentCollectionsPanel
        section={props.section}
        profile={props.profile}
        query={props.query}
        addArrayItem={props.addArrayItem}
        updateArrayItem={props.updateArrayItem}
        deleteArrayItem={props.deleteArrayItem}
        moveArrayItem={props.moveArrayItem}
        updatePath={props.updatePath}
        onImportProjects={props.onImportProjects}
        projectsSyncing={props.projectsSyncing}
      />

      <AdminContentUtilityPanel
        section={props.section}
        profile={props.profile}
        rawProfile={props.rawProfile}
        setRawProfile={props.setRawProfile}
        setRawDirty={props.setRawDirty}
        updateField={props.updateField}
        updatePath={props.updatePath}
        onApplyRaw={props.onApplyRaw}
      />
    </>
  );
}
