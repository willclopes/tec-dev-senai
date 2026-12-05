import styled from 'styled-components'

export const Container = styled.div`
  max-width: 1300px;
  margin: 0 auto;
  padding: 2.5rem 1.25rem;
`

export const Header = styled.header`
  background: var(--gradient-header);
  color: var(--text-primary);
  padding: 2rem 2.25rem;
  border-radius: 18px;
  border: 2px solid white;
  margin-bottom: 1.75rem;
  box-shadow: var(--shadow-card);
  text-align: center;

  h1 {
    font-size: 1.8rem;
    font-weight: 900;
    letter-spacing: -0.02em;
    margin-bottom: 0.3rem;
  }

  p {
    color: var(--text-secondary);
    font-size: 0.99rem;
  }
`

export const Card = styled.section`
  background: var(--bg-card);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.9);
  border-radius: 16px;
  padding: 1.65rem;
  margin-bottom: 1.5rem;
  box-shadow: var(--shadow-card);
`

export const Form = styled.form`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(175px, 1fr));
  gap: 0.85rem;

  input, select {
    padding: 0.72rem 0.9rem;
    border: 1px solid var(--border);
    border-radius: 10px;
    font-size: 0.94rem;
    background: #ffffff;
    color: var(--text-primary);
    transition: border-color 0.2s, box-shadow 0.2s;

    &:focus {
      outline: none;
      border-color: var(--accent-purple);
      box-shadow: 0 0 0 3px rgba(168, 85, 247, 0.14);
    }
  }
`

export const Button = styled.button`
  padding: 0.7rem 1.15rem;
  border-radius: 10px;
  border: none;
  font-weight: 600;
  font-size: 0.9rem;
  cursor: pointer;
  transition: transform 0.18s ease, box-shadow 0.18s ease, filter 0.18s ease;

  background: ${({ $variant }) =>
    $variant === 'danger'
      ? 'var(--btn-danger-bg)'
      : $variant === 'secondary'
      ? 'var(--btn-secondary-bg)'
      : 'var(--gradient-primary)'};

  color: ${({ $variant }) =>
    $variant === 'danger'
      ? 'var(--btn-danger-text)'
      : $variant === 'secondary'
      ? 'var(--btn-secondary-text)'
      : '#ffffff'};

  &:hover {
    transform: translateY(-1px);
    filter: brightness(0.97);
    box-shadow: ${({ $variant }) => ($variant ? 'none' : 'var(--shadow-hover)')};
  }

  &:active {
    transform: translateY(0);
  }
`

export const FilterBar = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.85rem;
  margin-bottom: 1.25rem;
  padding-bottom: 1.25rem;
  border-bottom: 1px dashed var(--border);

  input, select {
    flex: 1;
    min-width: 180px;
    padding: 0.68rem 0.9rem;
    border: 1px solid var(--border);
    border-radius: 10px;
    background: #ffffff;
    color: var(--text-primary);
    font-size: 0.94rem;
    transition: border-color 0.2s, box-shadow 0.2s;

    &:focus {
      outline: none;
      border-color: var(--accent-coral);
      box-shadow: 0 0 0 3px rgba(251, 113, 133, 0.14);
    }
  }
`

export const BookList = styled.ul`
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
`

export const BookItem = styled.li`
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 1rem;
  padding: 1.1rem 1.25rem;
  border-radius: 12px;
  background: #ffffff;
  border: 1px solid var(--border);
  border-left: 8px solid
    ${({ $available }) =>
      $available ? 'var(--status-available)' : 'var(--status-unavailable)'};
  transition: transform 0.2s ease, box-shadow 0.2s ease;


  &:hover {
    transform: translateX(3px);
    box-shadow: var(--shadow-card);
  }

  strong {
    display: block;
    font-size: 1.02rem;
    color: var(--text-primary);
    margin-bottom: 0.2rem;
  }

  span {
    color: var(--text-secondary);
    font-size: 0.88rem;
  }
`

export const Actions = styled.div`
  display: flex;
  gap: 0.5rem;
`

export const ErrorBox = styled.p`
  margin-top: 1rem;
  padding: 0.75rem 1rem;
  border-radius: 10px;
  background: var(--btn-danger-bg);
  border-left: 4px solid var(--accent-coral);
  color: var(--btn-danger-text);
  font-size: 0.9rem;
  font-weight: 500;
`