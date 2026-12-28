/** @param {{ sessionRepository: import('../../domain/repositories/session-repository').SessionRepository }} deps */
export const makeGetSession = ({ sessionRepository }) => () => sessionRepository.getCurrent()
