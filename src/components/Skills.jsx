import styles from './Skills.module.css'

const Skills = ({ skills }) => {
  return (
    <section className={styles.skills} id="skills">
      <h2 className={styles.sectionTitle}>Skills</h2>
      <div className={styles.skillsGrid}>
        {skills.map((skill, index) => (
          <div key={index} className={styles.skillItem} style={{ animationDelay: `${index * 0.1}s` }}>
            <div className={styles.skillHeader}>
              <span className={styles.skillName}>{skill.name}</span>
              <span className={styles.skillPercentage}>{skill.level}%</span>
            </div>
            <div className={styles.skillBar}>
              <div 
                className={styles.skillProgress} 
                style={{ width: `${skill.level}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Skills


