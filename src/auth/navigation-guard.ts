export const getVisibleModules = (internalRole: string): string[] => {
    if (internalRole === 'superuser' || internalRole === 'supervisor') {
        return ['public', 'private', 'dispatcher', 'consumer'];
    }

    // Mapping internal roles to application role IDs used in navigational components
    switch (internalRole) {
        case 'publico': return ['public'];
        case 'privado': return ['private'];
        case 'despachador': return ['dispatcher'];
        case 'cliente': return ['consumer'];
        default: return [internalRole]; // Fallback
    }
};
