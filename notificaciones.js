/**
 * Sistema de Notificaciones
 * Módulo principal para gestión de notificaciones en tiempo real
 * 
 * @author Franco Sosa
 * @version 1.0.0
 * @date 2025-12-30
 */

class SistemaNotificaciones {
    constructor(config = {}) {
        this.notificaciones = [];
        this.usuarios = new Map();
        this.canales = ['email', 'push', 'sms', 'in-app'];
        this.config = {
            maxNotificaciones: config.maxNotificaciones || 1000,
            tiempoExpiracion: config.tiempoExpiracion || 30 * 24 * 60 * 60 * 1000, // 30 días
            ...config
        };
    }

    /**
     * Registra un nuevo usuario en el sistema
     * @param {string} usuarioId - ID único del usuario
     * @param {Object} preferencias - Preferencias de notificación
     */
    registrarUsuario(usuarioId, preferencias = {}) {
        this.usuarios.set(usuarioId, {
            id: usuarioId,
            preferencias: {
                canales: preferencias.canales || ['email', 'in-app'],
                horarioInicio: preferencias.horarioInicio || '08:00',
                horarioFin: preferencias.horarioFin || '22:00',
                ...preferencias
            },
            notificaciones: []
        });
        console.log(`✅ Usuario ${usuarioId} registrado exitosamente`);
    }

    /**
     * Envía una notificación a un usuario específico
     * @param {string} usuarioId - ID del usuario destinatario
     * @param {string} mensaje - Contenido de la notificación
     * @param {string} tipo - Tipo: info, success, warning, error
     * @param {Object} opciones - Opciones adicionales
     * @returns {Object} Notificación creada
     */
    enviarNotificacion(usuarioId, mensaje, tipo = 'info', opciones = {}) {
        if (!this.usuarios.has(usuarioId)) {
            console.warn(`⚠️ Usuario ${usuarioId} no encontrado. Registrando...`);
            this.registrarUsuario(usuarioId);
        }

        const notificacion = {
            id: `notif-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
            usuarioId: usuarioId,
            mensaje: mensaje,
            tipo: tipo,
            fecha: new Date(),
            leida: false,
            prioridad: opciones.prioridad || 'normal',
            categoria: opciones.categoria || 'general',
            metadata: opciones.metadata || {}
        };
        
        this.notificaciones.push(notificacion);
        const usuario = this.usuarios.get(usuarioId);
        usuario.notificaciones.push(notificacion.id);
        
        // Simular envío por diferentes canales
        this._enviarPorCanales(usuario, notificacion);
        
        console.log(`📨 Notificación enviada a ${usuarioId}: ${mensaje}`);
        return notificacion;
    }

    /**
     * Envía notificación por los canales configurados del usuario
     * @private
     */
    _enviarPorCanales(usuario, notificacion) {
        const canales = usuario.preferencias.canales;
        canales.forEach(canal => {
            console.log(`  📡 Enviando por ${canal}...`);
        });
    }

    /**
     * Obtiene todas las notificaciones de un usuario
     * @param {string} usuarioId - ID del usuario
     * @param {Object} filtros - Filtros opcionales (leidas, tipo, etc)
     * @returns {Array} Lista de notificaciones
     */
    obtenerNotificaciones(usuarioId, filtros = {}) {
        let notificaciones = this.notificaciones.filter(n => n.usuarioId === usuarioId);
        
        if (filtros.leidas !== undefined) {
            notificaciones = notificaciones.filter(n => n.leida === filtros.leidas);
        }
        
        if (filtros.tipo) {
            notificaciones = notificaciones.filter(n => n.tipo === filtros.tipo);
        }
        
        if (filtros.categoria) {
            notificaciones = notificaciones.filter(n => n.categoria === filtros.categoria);
        }
        
        return notificaciones.sort((a, b) => b.fecha - a.fecha);
    }

    /**
     * Marca una notificación como leída
     * @param {string} notificacionId - ID de la notificación
     * @returns {boolean} True si se marcó correctamente
     */
    marcarComoLeida(notificacionId) {
        const notif = this.notificaciones.find(n => n.id === notificacionId);
        if (notif) {
            notif.leida = true;
            notif.fechaLectura = new Date();
            console.log(`✓ Notificación ${notificacionId} marcada como leída`);
            return true;
        }
        console.error(`✗ Notificación ${notificacionId} no encontrada`);
        return false;
    }

    /**
     * Marca todas las notificaciones de un usuario como leídas
     * @param {string} usuarioId - ID del usuario
     * @returns {number} Cantidad de notificaciones marcadas
     */
    marcarTodasComoLeidas(usuarioId) {
        let count = 0;
        this.notificaciones
            .filter(n => n.usuarioId === usuarioId && !n.leida)
            .forEach(n => {
                n.leida = true;
                n.fechaLectura = new Date();
                count++;
            });
        console.log(`✓ ${count} notificaciones marcadas como leídas para ${usuarioId}`);
        return count;
    }

    /**
     * Elimina notificaciones antiguas basándose en la configuración
     */
    limpiarNotificacionesAntiguas() {
        const ahora = Date.now();
        const inicial = this.notificaciones.length;
        
        this.notificaciones = this.notificaciones.filter(n => {
            const edad = ahora - n.fecha.getTime();
            return edad < this.config.tiempoExpiracion;
        });
        
        const eliminadas = inicial - this.notificaciones.length;
        if (eliminadas > 0) {
            console.log(`🗑️ Se eliminaron ${eliminadas} notificaciones antiguas`);
        }
    }

    /**
     * Obtiene estadísticas del sistema
     * @returns {Object} Estadísticas generales
     */
    obtenerEstadisticas() {
        const stats = {
            totalNotificaciones: this.notificaciones.length,
            totalUsuarios: this.usuarios.size,
            notificacionesLeidas: this.notificaciones.filter(n => n.leida).length,
            notificacionesNoLeidas: this.notificaciones.filter(n => !n.leida).length,
            porTipo: {},
            porCategoria: {}
        };

        // Estadísticas por tipo
        this.notificaciones.forEach(n => {
            stats.porTipo[n.tipo] = (stats.porTipo[n.tipo] || 0) + 1;
            stats.porCategoria[n.categoria] = (stats.porCategoria[n.categoria] || 0) + 1;
        });

        return stats;
    }
}

// Exportar para uso en Node.js
if (typeof module !== 'undefined' && module.exports) {
    module.exports = SistemaNotificaciones;
}

// Ejemplo de uso
if (require.main === module) {
    const sistema = new SistemaNotificaciones();
    
    // Registrar usuarios
    sistema.registrarUsuario('user001', { canales: ['email', 'push'] });
    sistema.registrarUsuario('user002', { canales: ['email', 'in-app'] });
    
    // Enviar notificaciones
    sistema.enviarNotificacion('user001', 'Bienvenido al sistema', 'success');
    sistema.enviarNotificacion('user001', 'Tienes un nuevo mensaje', 'info');
    sistema.enviarNotificacion('user002', 'Actualización disponible', 'warning');
    
    // Ver estadísticas
    console.log('\n📊 Estadísticas:', sistema.obtenerEstadisticas());
}
