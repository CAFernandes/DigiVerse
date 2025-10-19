import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { authService } from '../../services/auth';
import { SEO } from '../../components/common/SEO';

export function Login() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const { signIn } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      console.log('Chamando /token...');
      // Temporariamente usando o endpoint /token que não requer autenticação
      const response = await authService.getToken();
      console.log('Token recebido:', response);

      signIn(response);
      console.log('Token salvo no localStorage');

      // Redireciona para a home com os Digimons
      navigate('/');
    } catch (err: any) {
      console.error('Erro ao obter token:', err);
      setError(err.response?.data?.message || 'Erro ao obter token. Tente novamente.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <SEO
        title="Login"
        description="Acesse o mundo digital dos Digimons! Faça login para explorar o catálogo completo de criaturas digitais, suas evoluções e características."
        keywords={['login', 'entrar', 'acessar', 'digimon', 'mundo digital', 'autenticação']}
        url="/login"
      />
      <div className="min-h-screen flex items-center justify-center px-3 py-6">
      <div className="glass-card p-6 rounded-3xl max-w-md w-full animate-fade-in">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold mb-2 text-glow">Bem-vindo de volta</h1>
        <p className="text-gray-400">Clique para acessar o mundo digital</p>
      </div>

      {error && (
        <div className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 animate-shake">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <button
          type="submit"
          disabled={isLoading}
          className="w-full py-3 px-4 bg-gradient-to-r from-primary-500 to-secondary-500 hover:from-primary-600 hover:to-secondary-600 text-white font-semibold rounded-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg hover:shadow-primary-500/50"
        >
          {isLoading ? (
            <div className="flex items-center justify-center">
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
              Entrando...
            </div>
          ) : (
            'Entrar no Mundo Digital'
          )}
        </button>
      </form>        <div className="mt-6 text-center">
          <p className="text-gray-400">
            Não tem uma conta?{' '}
            <Link to="/register" className="text-primary-400 hover:text-primary-300 font-semibold">
              Cadastre-se
            </Link>
          </p>
        </div>
      </div>
    </div>
    </>
  );
}
