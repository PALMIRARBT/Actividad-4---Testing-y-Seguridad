import { renderHook, act } from '@testing-library/react';
import ProjectContext, { ProjectProvider } from '../ProjectContext';
import { useContext } from 'react';
import { Project } from '../../model/project';

describe('ProjectContext', () => {
  function wrapper({ children }: any) {
    return <ProjectProvider>{children}</ProjectProvider>;
  }

  it('estado inicial: project es undefined', () => {
    const { result } = renderHook(() => useContext(ProjectContext), { wrapper });
    expect(result.current.project).toBeUndefined();
  });

  it('agrega un proyecto', () => {
    const { result } = renderHook(() => useContext(ProjectContext), { wrapper });
    const mockProject: Project = {
      _id: '1',
      title: 'Test',
      description: 'desc',
      version: '1.0',
      link: '',
      tag: '',
      timestamp: Date.now()
    };
    act(() => {
      result.current.addProject(mockProject);
    });
    expect(result.current.project).toEqual(mockProject);
  });

  it('elimina el proyecto', () => {
    const { result } = renderHook(() => useContext(ProjectContext), { wrapper });
    const mockProject: Project = {
      _id: '1',
      title: 'Test',
      description: 'desc',
      version: '1.0',
      link: '',
      tag: '',
      timestamp: Date.now()
    };
    act(() => {
      result.current.addProject(mockProject);
      result.current.removeProject();
    });
    expect(result.current.project).toBeUndefined();
  });
});
