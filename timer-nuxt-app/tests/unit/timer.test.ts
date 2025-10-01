import { render, fireEvent } from '@testing-library/vue'
import { useTimerStore } from '@/stores/timer'


it('should CountUp when start', () => {
    const { someObj } = render(Hello, {
        props: {name: 'taro'},
    })
})

it('should stop when stop', () => {
    const { someObj } = render(Hello, {
        props: {name: 'taro'},
    })

})