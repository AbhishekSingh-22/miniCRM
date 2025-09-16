import { useState } from 'react';
import styled from 'styled-components';

const RuleContainer = styled.div`
  border: 1px solid #e5e7eb;
  border-radius: 0.5rem;
  padding: 1rem;
  margin: 1rem 0;
`;

const RuleGroup = styled.div`
  margin: 1rem 0;
  padding-left: ${props => props.nested ? '2rem' : '0'};
  border-left: ${props => props.nested ? '2px solid #e5e7eb' : 'none'};
`;

const RuleRow = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  margin: 0.5rem 0;
`;

const Select = styled.select`
  padding: 0.5rem;
  border: 1px solid #e5e7eb;
  border-radius: 0.375rem;
  min-width: 150px;
`;

const Input = styled.input`
  padding: 0.5rem;
  border: 1px solid #e5e7eb;
  border-radius: 0.375rem;
`;

const Button = styled.button`
  background-color: ${props => props.variant === 'secondary' ? '#f3f4f6' : '#2563eb'};
  color: ${props => props.variant === 'secondary' ? '#4b5563' : 'white'};
  padding: 0.5rem 1rem;
  border-radius: 0.375rem;
  border: none;
  cursor: pointer;
  font-weight: 500;

  &:hover {
    background-color: ${props => props.variant === 'secondary' ? '#e5e7eb' : '#1d4ed8'};
  }
`;

const operators = {
  numeric: ['>', '<', '>=', '<=', '=', '!='],
  string: ['equals', 'contains', 'starts_with', 'ends_with'],
  date: ['before', 'after', 'between', 'within_last']
};

const fields = [
  { id: 'totalSpent', name: 'Total Spent', type: 'numeric' },
  { id: 'totalVisits', name: 'Total Visits', type: 'numeric' },
  { id: 'lastVisit', name: 'Last Visit', type: 'date' },
  { id: 'status', name: 'Status', type: 'string' }
];

const RuleBuilder = ({ onChange }) => {
  const [rules, setRules] = useState({
    condition: 'AND',
    rules: []
  });

  const addRule = () => {
    setRules(prev => ({
      ...prev,
      rules: [...prev.rules, { field: '', operator: '', value: '' }]
    }));
  };

  const addGroup = () => {
    setRules(prev => ({
      ...prev,
      rules: [...prev.rules, { condition: 'AND', rules: [] }]
    }));
  };

  const updateRule = (index, field, value) => {
    const newRules = { ...rules };
    if (!newRules.rules[index].hasOwnProperty('rules')) {
      newRules.rules[index] = { ...newRules.rules[index], [field]: value };
    }
    setRules(newRules);
    onChange?.(newRules);
  };

  const removeRule = (index) => {
    setRules(prev => ({
      ...prev,
      rules: prev.rules.filter((_, i) => i !== index)
    }));
  };

  const toggleCondition = () => {
    setRules(prev => ({
      ...prev,
      condition: prev.condition === 'AND' ? 'OR' : 'AND'
    }));
  };

  return (
    <RuleContainer>
      <Button 
        variant="secondary" 
        onClick={toggleCondition}
      >
        {rules.condition}
      </Button>

      {rules.rules.map((rule, index) => (
        <RuleGroup key={index} nested={rule.hasOwnProperty('rules')}>
          {rule.hasOwnProperty('rules') ? (
            <RuleBuilder 
              onChange={(groupRules) => updateRule(index, 'rules', groupRules)}
            />
          ) : (
            <RuleRow>
              <Select
                value={rule.field}
                onChange={(e) => updateRule(index, 'field', e.target.value)}
              >
                <option value="">Select Field</option>
                {fields.map(field => (
                  <option key={field.id} value={field.id}>
                    {field.name}
                  </option>
                ))}
              </Select>

              {rule.field && (
                <Select
                  value={rule.operator}
                  onChange={(e) => updateRule(index, 'operator', e.target.value)}
                >
                  <option value="">Select Operator</option>
                  {operators[fields.find(f => f.id === rule.field)?.type || 'string'].map(op => (
                    <option key={op} value={op}>{op}</option>
                  ))}
                </Select>
              )}

              <Input
                type="text"
                value={rule.value}
                onChange={(e) => updateRule(index, 'value', e.target.value)}
                placeholder="Enter value"
              />

              <Button variant="secondary" onClick={() => removeRule(index)}>
                Remove
              </Button>
            </RuleRow>
          )}
        </RuleGroup>
      ))}

      <div style={{ marginTop: '1rem' }}>
        <Button variant="secondary" onClick={addRule} style={{ marginRight: '0.5rem' }}>
          Add Rule
        </Button>
        <Button variant="secondary" onClick={addGroup}>
          Add Group
        </Button>
      </div>
    </RuleContainer>
  );
};

export default RuleBuilder;