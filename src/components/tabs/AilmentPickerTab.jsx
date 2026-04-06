import { useApp } from "../../context/AppContext";
import { AILMENT_GROUPS, getAilmentIcon } from "../../data/ailmentIcons";

export function AilmentPickerTab() {
  const { navigateToDrugTab } = useApp();

  const handlePick = (searchTerm) => {
    navigateToDrugTab(searchTerm);
  };

  return (
    <div className="ailment-picker">
      <div className="ailment-picker-intro">
        <h3>Browse by Condition</h3>
        <p>Select a health concern to find the top drugs prescribed for it and their natural alternatives.</p>
      </div>

      <div className="ailment-groups">
        {AILMENT_GROUPS.map((group) => (
          <div key={group.group} className="ailment-group">
            <h4 className="ailment-group-title">{group.group}</h4>
            <div className="ailment-cards">
              {group.items.map((item) => (
                <button
                  key={item.label}
                  className="ailment-card"
                  onClick={() => handlePick(item.search)}
                >
                  <span className="ailment-icon">{getAilmentIcon(item.label)}</span>
                  <span className="ailment-label">{item.label}</span>
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
