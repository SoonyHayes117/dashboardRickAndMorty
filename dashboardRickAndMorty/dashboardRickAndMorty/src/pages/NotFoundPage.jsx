import { useNavigate } from 'react-router-dom';
import { House } from 'lucide-react';
import StateMessage from '../components/StateMessage.jsx';

// Exibida para qualquer rota que não exista.
export default function NotFoundPage() {
  const navigate = useNavigate();
  return (
    <StateMessage
      variant="notFound"
      title="Você caiu em uma dimensão inexistente"
      description="O endereço acessado não corresponde a nenhuma tela do dashboard."
      action={{ label: 'Voltar para Personagens', icon: House, onClick: () => navigate('/personagens') }}
    />
  );
}
