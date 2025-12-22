import Card from '@/shared/components/Card'
import { CheckCheck, ClockAlert, TimerOff, Users2 } from 'lucide-react'
import React from 'react'

const Cards = () => {
  return (
    <div className='flex justify-between gap-2'>
      <Card
        name="Usuários Ativos"
        description="Quantidade de usuários no sistema"
        text="Usuários ativos"
        value={27}
        progress={20}
        icon={<Users2 size={20} />}
      />
      <Card
        name="Clientes Cadastrados"
        description="Quantidade de clientes no sistema"
        text="Clientes Cadastrados"
        value={12}
        progress={13}
        icon={<Users2 size={20} />}
      />
      <Card
        name="Serviços Pendentes"
        description="Quantidade de serviços pendentes"
        text="Serviços pendentes"
        value={15}
        progress={40}
        icon={<ClockAlert size={20} />}
      />
      <Card
        name="Serviços Atrasados"
        description="Quantidade de serviços pendentes"
        text="Serviços pendentes"
        value={4}
        progress={15}
        icon={<TimerOff size={20} />}
      />
      <Card
        name="Serviços Concluídos"
        description="Quantidade de serviços concluídos"
        text="Serviços concluídos"
        value={17}
        progress={26}
        icon={<CheckCheck size={20} />}
      />
      

      


    </div>
  )
}

export default Cards
