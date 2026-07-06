

import homeContext from './pages/index_page';

export default (page) => {
    switch (page) {
        case '/index.html':
            return homeContext;

        default:
            return {};
    }
};